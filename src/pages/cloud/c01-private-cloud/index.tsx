import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dialog as MobileDialog } from 'antd-mobile';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoButton from '@/components/ui/HojoButton';
import { PaIconChevronRight } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';
import { useC01TypeFilterOptions } from '../c01-type-filter-options';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';

export function pageConfig() {
  return {
    title: i18n.t('c01PageTitle', { ns: 'message-knowledge' }),
  };
}

type RowStatus = 'processing' | 'completed' | 'failed';

type IconKind =
  | { kind: 'plate'; src: string }
  | { kind: 'thumb'; src: string };

type KbState = 'analyzing' | 'incomplete' | 'unsupported';

interface DynRowModel {
  id: string;
  status: RowStatus;
  titleKey: string;
  metaPartKeys: string[];
  icon: IconKind;
  /** 失败行：右侧操作区与 HTML .dyn-actions-group 一致 */
  wrapActions?: boolean;
  /** 行触发文件管理弹窗时的 KB 状态；不传则默认 analyzing */
  kbState?: KbState;
}

const MOCK_ROWS: DynRowModel[] = [
  {
    id: 'dyn-0',
    status: 'processing',
    titleKey: 'k08RowProc1Title',
    metaPartKeys: ['c01Meta269kb', 'c01MetaLabelMeetingNotes', 'c01MetaTime215'],
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-meeting.svg` },
  },
  {
    id: 'dyn-1',
    status: 'processing',
    titleKey: 'k08RowProc2Title',
    metaPartKeys: ['c01Meta725kb', 'c01MetaLabelTranslateSummary', 'c01MetaTime215'],
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-translate.svg` },
    kbState: 'incomplete',
  },
  {
    id: 'dyn-3',
    status: 'completed',
    titleKey: 'c01RowDoneTitleLong',
    metaPartKeys: ['c01Meta269kb', 'c01MetaLabelMeetingNotes', 'c01MetaTime215'],
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-meeting.svg` },
    kbState: 'unsupported',
  },
  {
    id: 'dyn-4',
    status: 'completed',
    titleKey: 'k08RowDone2Title',
    metaPartKeys: ['c01Meta725kb', 'c01MetaLabelTranslateSummary', 'c01MetaTime215'],
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-translate.svg` },
  },
  {
    id: 'dyn-2',
    status: 'failed',
    titleKey: 'k08RowFailedTitle',
    metaPartKeys: ['c01Meta25mb', 'c01MetaLabelFile', 'c01MetaTimeMar25'],
    icon: { kind: 'thumb', src: `${OSS}/hojo-design/hojo-pa/knowledge/kg-background.png` },
    wrapActions: true,
  },
  {
    id: 'dyn-5',
    status: 'completed',
    titleKey: 'k08RowDone3Title',
    metaPartKeys: ['c01Meta25mb', 'c01MetaLabelFile', 'c01MetaTimeMar25'],
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-type-image.svg` },
  },
  {
    id: 'dyn-6',
    status: 'completed',
    titleKey: 'k08RowDone4Title',
    metaPartKeys: ['c01Meta25mb', 'c01MetaLabelFile', 'c01MetaTimeMar25'],
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-type.svg` },
  },
  {
    id: 'dyn-7',
    status: 'completed',
    titleKey: 'k08RowDone5Title',
    metaPartKeys: ['c01Meta13kb', 'c01MetaLabelExternalLink', 'c01MetaTimeMar25'],
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-link-type.svg` },
  },
  {
    id: 'dyn-8',
    status: 'completed',
    titleKey: 'k08RowDone5Title',
    metaPartKeys: ['c01Meta13kb', 'c01MetaLabelExternalLink', 'c01MetaTimeMar25'],
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-link-type.svg` },
  },
];

const ICON_CLOUD = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-cloud.svg`;
const ICON_ADD = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-add.svg`;
const ICON_VIEW = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-view.svg`;
const ICON_MESSAGE = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-message.svg`;
const ICON_DOWNLOAD = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-download.svg`;

function RowIcon({ icon }: { icon: IconKind }) {
  if (icon.kind === 'plate') {
    return (
      <div className={classNames(s.dynIconWrap, s.paTypePlate)} aria-hidden>
        <img className={s.dynPaTypeIcon} src={icon.src} alt="" />
      </div>
    );
  }
  return (
    <div className={s.dynIconWrap}>
      <img className={s.dynThumb} src={icon.src} alt="" />
    </div>
  );
}

export default function PrivateCloudC01Page() {
  const { t } = useTranslation('message-knowledge');
  const typeFilterOptions = useC01TypeFilterOptions();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pullRef = useRef<HTMLDivElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  const queryParams = useMemo(() => {
    if (typeof window === 'undefined') return new URLSearchParams();
    const searchParams = new URLSearchParams(window.location.search);
    const hashQuery = window.location.hash.includes('?')
      ? window.location.hash.slice(window.location.hash.indexOf('?') + 1)
      : '';
    const hashParams = new URLSearchParams(hashQuery);
    hashParams.forEach((value, key) => {
      if (!searchParams.has(key)) searchParams.set(key, value);
    });
    return searchParams;
  }, []);

  const subscriptionStatus = useMemo<'pro' | 'free'>(() => {
    const queryValue = (queryParams.get('subscriptionStatus') || '').trim().toLowerCase();
    if (queryValue === 'free') return 'free';
    return 'pro';
  }, [queryParams]);

  const isStorageOverflow = useMemo(() => {
    const value = (queryParams.get('storageState') || '').trim().toLowerCase();
    return value === 'overflow' || value === 'exceeded';
  }, [queryParams]);

  const isSubscriptionFree = subscriptionStatus === 'free';
  const subscriptionBadgeKey = isSubscriptionFree ? 'c01FreeBadge' : 'c01ProBadge';
  const subscriptionHintKey = isSubscriptionFree
    ? 'c01SubscriptionHintFree'
    : 'c01SubscriptionHint';

  const [sortPopupOpen, setSortPopupOpen] = useState(false);
  const [typePopupOpen, setTypePopupOpen] = useState(false);
  const [currentSort, setCurrentSort] = useState('newToOld');
  const [currentType, setCurrentType] = useState('all');
  const [storageNoticeVisible, setStorageNoticeVisible] = useState(true);
  const [fileMgmtRow, setFileMgmtRow] = useState<DynRowModel | null>(null);

  const [pullHeight, setPullHeight] = useState(0);
  const pullHeightRef = useRef(0);
  const [pullRefreshing, setPullRefreshing] = useState(false);
  const [pullLabelKey, setPullLabelKey] = useState<'c01PullRefreshIdle' | 'c01PullRefreshSuccess'>('c01PullRefreshIdle');
  const pullGestureRef = useRef(false);
  const startYRef = useRef(0);
  const lastTouchTsRef = useRef(0);
  const mouseMoveRef = useRef<((ev: MouseEvent) => void) | null>(null);
  const mouseUpRef = useRef<(() => void) | null>(null);

  const onBack = useCallback(() => {
    window.history.back?.();
  }, []);

  const closeAllPopups = useCallback(() => {
    setSortPopupOpen(false);
    setTypePopupOpen(false);
    setFileMgmtRow(null);
  }, []);

  const openFileMgmt = useCallback((row: DynRowModel) => {
    setSortPopupOpen(false);
    setTypePopupOpen(false);
    setFileMgmtRow(row);
  }, []);

  /** 下载到本地：在页面中央以项目 MobileDialog 形式弹出提示（参考 ui-component/hojoMobileDialog 的单按钮提示弹窗用法）；
   *  进度 24% 为静态演示值，文案走 i18n c01DownloadDialog* keys。 */
  const openDownloadDialog = useCallback(() => {
    const progress = 24;
    const handler = MobileDialog.show({
      content: (
        <div className={s.downloadDialogBody}>
          <div className={s.downloadDialogMain}>
            <div className={s.downloadDialogTitle}>{t('c01DownloadDialogTitle', { progress })}</div>
            <p className={classNames('cnBodyM', s.downloadDialogDesc)}>{t('c01DownloadDialogDesc')}</p>
            <div
              className={s.downloadDialogProgress}
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              aria-label={t('c01DownloadDialogTitle', { progress })}
            >
              <div className={s.downloadDialogProgressBar} style={{ width: `${progress}%` }} />
            </div>
          </div>
          <div className={classNames(s.downloadDialogActions, s.downloadDialogActionsSingle)}>
            <HojoButton
              variant="default"
              size="large"
              className={s.downloadDialogBtnFull}
              onClick={() => handler.close()}
            >
              {t('c01DownloadDialogCancel')}
            </HojoButton>
          </div>
        </div>
      ),
      actions: [],
      className: 'dialog',
    });
  }, [t]);

  /** 储存提示条：跟随 storageState=overflow 显示；点击关闭后会被隐藏 */
  const showStorageNotice = isStorageOverflow && storageNoticeVisible;

  const fileMgmtKbState: KbState = fileMgmtRow?.kbState ?? 'analyzing';
  const fileMgmtKbStatusTextKey = (
    fileMgmtKbState === 'incomplete'
      ? 'c01FileMgmtKbStatusIncomplete'
      : fileMgmtKbState === 'unsupported'
        ? 'c01FileMgmtKbStatusUnsupported'
        : 'c01FileMgmtKbStatusAnalyzing'
  );
  const fileMgmtKbBtnTextKey = (
    fileMgmtKbState === 'incomplete'
      ? 'c01FileMgmtKbBtnStart'
      : fileMgmtKbState === 'unsupported'
        ? 'c01FileMgmtKbBtnComing'
        : 'c01FileMgmtKbBtnCancel'
  );
  const fileMgmtKbBtnDisabled = fileMgmtKbState === 'unsupported';
  const fileMgmtKbHideSpin = fileMgmtKbState !== 'analyzing';
  const fileMgmtKbNeutral = fileMgmtKbState !== 'analyzing';

  const maxPull = 56;
  const threshold = 40;

  const setPullVisual = useCallback((px: number) => {
    pullHeightRef.current = px;
    setPullHeight(px);
    const icon = iconRef.current;
    if (!icon) return;
    const deg = Math.min(px * 3.5, 360);
    icon.style.transform = px > 0 ? `rotate(${deg}deg)` : '';
  }, []);

  const resetPull = useCallback(() => {
    pullGestureRef.current = false;
    pullHeightRef.current = 0;
    setPullRefreshing(false);
    setPullLabelKey('c01PullRefreshIdle');
    setPullHeight(0);
    const icon = iconRef.current;
    if (icon) icon.style.transform = '';
  }, []);

  const finishRefresh = useCallback(() => {
    setPullRefreshing(false);
    setPullLabelKey('c01PullRefreshIdle');
    pullHeightRef.current = 0;
    setPullHeight(0);
    const icon = iconRef.current;
    if (icon) icon.style.transform = '';
  }, []);

  const endPullGesture = useCallback(() => {
    if (!pullGestureRef.current || pullRefreshing) return;
    const h = pullHeightRef.current;
    pullGestureRef.current = false;
    if (h >= threshold) {
      setPullLabelKey('c01PullRefreshSuccess');
      setPullRefreshing(true);
      pullHeightRef.current = maxPull;
      setPullHeight(maxPull);
      window.setTimeout(finishRefresh, 900);
    } else {
      resetPull();
    }
  }, [finishRefresh, maxPull, pullRefreshing, resetPull, threshold]);

  const detachMouse = useCallback(() => {
    if (mouseMoveRef.current) {
      document.removeEventListener('mousemove', mouseMoveRef.current);
      document.removeEventListener('mouseup', mouseUpRef.current!);
      mouseMoveRef.current = null;
      mouseUpRef.current = null;
    }
  }, []);

  useEffect(() => {
    const scroller = scrollRef.current;
    const pullEl = pullRef.current;
    if (!scroller || !pullEl) return;

    const isScrollerScrollable = () => scroller.scrollHeight > scroller.clientHeight + 1;

    const onTouchStart = (e: TouchEvent) => {
      /* scrollContent 内容未溢出（如大尺寸预览或内容少时）时跳过 pull，避免 preventDefault 阻止外层 devicePageMount 滚动 */
      if (!isScrollerScrollable()) return;
      if (scroller.scrollTop > 2) return;
      startYRef.current = e.touches[0].clientY;
      pullGestureRef.current = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!pullGestureRef.current || pullRefreshing) return;
      if (!isScrollerScrollable() || scroller.scrollTop > 0) {
        pullGestureRef.current = false;
        setPullVisual(0);
        return;
      }
      const dy = e.touches[0].clientY - startYRef.current;
      if (dy > 0) {
        e.preventDefault();
        const h = Math.min(dy * 0.45, maxPull);
        setPullVisual(h);
      }
    };

    const onTouchEnd = () => {
      lastTouchTsRef.current = Date.now();
      endPullGesture();
    };

    scroller.addEventListener('touchstart', onTouchStart, { passive: true });
    scroller.addEventListener('touchmove', onTouchMove, { passive: false });
    scroller.addEventListener('touchend', onTouchEnd);

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      if (Date.now() - lastTouchTsRef.current < 500) return;
      if (!isScrollerScrollable()) return;
      if (scroller.scrollTop > 2) return;
      if (pullRefreshing) return;
      startYRef.current = e.clientY;
      pullGestureRef.current = true;

      const onMove = (ev: MouseEvent) => {
        if (!pullGestureRef.current || pullRefreshing) return;
        if (!isScrollerScrollable() || scroller.scrollTop > 0) {
          pullGestureRef.current = false;
          setPullVisual(0);
          detachMouse();
          return;
        }
        const dy = ev.clientY - startYRef.current;
        if (dy > 0) {
          ev.preventDefault();
          const hm = Math.min(dy * 0.45, maxPull);
          setPullVisual(hm);
        }
      };

      const onUp = () => {
        detachMouse();
        endPullGesture();
      };

      mouseMoveRef.current = onMove;
      mouseUpRef.current = onUp;
      document.addEventListener('mousemove', onMove, { passive: false });
      document.addEventListener('mouseup', onUp);
    };

    scroller.addEventListener('mousedown', onMouseDown);

    return () => {
      scroller.removeEventListener('touchstart', onTouchStart);
      scroller.removeEventListener('touchmove', onTouchMove);
      scroller.removeEventListener('touchend', onTouchEnd);
      scroller.removeEventListener('mousedown', onMouseDown);
      detachMouse();
    };
  }, [detachMouse, endPullGesture, maxPull, pullRefreshing, setPullVisual]);

  const headerRight = (
    <button
      type="button"
      className={s.navActionLink}
      aria-label={t('c01HeaderUploadDetailsAria')}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <img src={ICON_CLOUD} alt="" width={24} height={24} />
    </button>
  );

  return (
    <div className={s.cardContainer}>
      <HojoHeader
        title={t('c01PageTitle')}
        backgroundColor="transparent"
        onBack={onBack}
        rightContent={headerRight}
      />

      {showStorageNotice ? (
        <div className={s.pcStorageNotice} role="status" aria-live="polite">
          <p className={classNames('cnBodyS', s.pcStorageNoticeText)}>{t('c01StorageNoticeText')}</p>
          <div className={s.pcStorageNoticeActions}>
            <button
              type="button"
              className={classNames('cnBodyS', s.pcStorageNoticeUpgrade)}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              {t('c01StorageNoticeUpgrade')}
            </button>
            <button
              type="button"
              className={s.pcStorageNoticeClose}
              aria-label={t('c01StorageNoticeCloseAria')}
              onClick={(e) => {
                e.stopPropagation();
                setStorageNoticeVisible(false);
              }}
            />
          </div>
        </div>
      ) : null}

      <div ref={scrollRef} className={s.scrollContent}>
        <div className={s.pcEntryRow}>
          <a
            href="#"
            className={s.pcEntryCard}
            aria-label={t('c01EntrySubscriptionAria')}
            onClick={(e) => e.preventDefault()}
          >
            <div className={s.pcEntryCardHeader}>
              <span className={classNames('cnHeadlineXsStrong', s.pcEntryCardTitle)}>{t('c01SubscriptionTitle')}</span>
              <PaIconChevronRight size={12} className={s.pcEntryChevron} aria-hidden />
            </div>
            <div className={s.pcEntrySubRow}>
              <span className={classNames('cnHeadlineXsStrong', s.pcEntrySubName)}>{t('c01SubscriptionName')}</span>
              <span
                className={classNames(
                  s.pcProBadge,
                  isSubscriptionFree && s.pcProBadgeFree,
                )}
              >
                <span className={classNames('cnHeadlineXsStrong', s.pcProBadgeLabel)}>{t(subscriptionBadgeKey)}</span>
              </span>
            </div>
            <p className={classNames('cnBodyS', s.pcEntrySubHint)}>
              {t(subscriptionHintKey)}
            </p>
          </a>
          <a
            href="#"
            className={s.pcEntryCard}
            aria-label={t('c01EntryStorageAria')}
            onClick={(e) => e.preventDefault()}
          >
            <div className={s.pcEntryCardHeader}>
              <span className={classNames('cnHeadlineXsStrong', s.pcEntryCardTitle)}>{t('c01StorageTitle')}</span>
            </div>
            <div className={s.pcEntryStorageBody}>
              <div
                className={classNames(s.pcStorageRingWrap, isStorageOverflow && s.pcStorageRingWrapOverflow)}
                aria-hidden
              >
                <svg className={s.pcStorageRingSvg} viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
                  <circle className={s.pcStorageRingTrack} cx="22" cy="22" r="19" />
                  <circle
                    className={classNames(s.pcStorageRingProgress, isStorageOverflow && s.pcStorageRingProgressOverflow)}
                    cx="22"
                    cy="22"
                    r="19"
                    transform="rotate(-90 22 22)"
                  />
                </svg>
                {isStorageOverflow ? <span className={s.pcStorageRingWarning} aria-hidden /> : null}
              </div>
              <div className={s.pcEntryStorageText}>
                <p className={classNames('cnHeadlineXsStrong', s.pcEntryStorageLine1)}>
                  <span className={isStorageOverflow ? s.pcEntryStorageLine1Overflow : undefined}>
                    {isStorageOverflow ? t('c01StorageLine1StrongOverflow') : t('c01StorageLine1Strong')}
                  </span>
                  <span className={s.pcEntryStorageLine1Muted}> {t('c01StorageLine1Muted')}</span>
                </p>
                <p className={classNames('cnBodyS', s.pcEntryStorageLine2)}>
                  {isStorageOverflow ? t('c01StoragePercentOverflow') : t('c01StoragePercent')}
                </p>
              </div>
            </div>
          </a>
        </div>

        <div
          ref={pullRef}
          className={classNames(s.pcPullRefresh, pullRefreshing && s.pcPullRefreshRefreshing)}
          style={{ height: pullHeight }}
          aria-hidden={pullHeight === 0 && !pullRefreshing}
        >
          <div className={s.pcPullRefreshInner}>
            <span ref={iconRef} className={s.pcPullRefreshIcon} aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M7.4238 6.70283C8.65089 5.64182 10.2505 5 12 5C15.866 5 19 8.134 19 12C19 13.4953 18.5311 14.8811 17.7324 16.0184L15.5 12H17.6C17.6 8.9072 15.0928 6.4 12 6.4C10.4949 6.4 9.12844 6.99379 8.12216 7.95989L7.4238 6.70283ZM16.5762 17.2972C15.3491 18.3582 13.7495 19 12 19C8.134 19 5 15.866 5 12C5 10.5047 5.46885 9.11891 6.26756 7.98161L8.5 12H6.4C6.4 15.0928 8.9072 17.6 12 17.6C13.5051 17.6 14.8715 17.0062 15.8779 16.0401L16.5762 17.2972Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className={classNames('cnBodyS', s.pcPullRefreshLabel)}>{t(pullLabelKey)}</span>
          </div>
        </div>

        <div className={s.dynListHeader} aria-label={t('c01ListHeaderAria')}>
          <h2 className={classNames('cnHeadlineXsStrong', s.dynListHeaderTitle)}>{t('c01ListHeaderTitle')}</h2>
          <div className={s.dynListHeaderFilters}>
            <button
              type="button"
              className={classNames(s.dynFilterBtn, 'cnBodyS', currentSort !== 'newToOld' && s.dynFilterBtnFiltered)}
              onClick={(e) => {
                e.stopPropagation();
                closeAllPopups();
                setSortPopupOpen(true);
              }}
              aria-label={t('c01FilterSort')}
              aria-haspopup="dialog"
            >
              <span>{t('c01FilterSort')}</span>
              <span className={s.dynFilterBtnIcon} aria-hidden />
            </button>
            <button
              type="button"
              className={classNames(s.dynFilterBtn, 'cnBodyS', currentType !== 'all' && s.dynFilterBtnFiltered)}
              onClick={(e) => {
                e.stopPropagation();
                closeAllPopups();
                setTypePopupOpen(true);
              }}
              aria-label={t('c01FilterType')}
              aria-haspopup="dialog"
            >
              <span>{t('c01FilterType')}</span>
              <span className={s.dynFilterBtnIcon} aria-hidden />
            </button>
          </div>
        </div>

        <div className={s.dynList}>
          {MOCK_ROWS.map((row) => {
            const moreBtn = (
              <button
                type="button"
                className={s.dynRowMore}
                aria-label={t('c01MoreA11y')}
                aria-haspopup="dialog"
                onClick={(e) => {
                  e.stopPropagation();
                  openFileMgmt(row);
                }}
              >
                <span className={classNames(s.dynRowMoreIcon, s.iconDotsSmall)} aria-hidden />
              </button>
            );
            return (
              <article key={row.id} className={s.dynRow} data-status={row.status}>
                <RowIcon icon={row.icon} />
                <div className={s.dynRowMain}>
                  <div className={classNames('cnHeadlineXsStrong', s.dynRowTitle)}>{t(row.titleKey)}</div>
                  <div className={classNames('cnBodyS', s.dynRowMeta)}>
                    {row.metaPartKeys.map((mk, idx) => (
                      <span key={`${row.id}-meta-${idx}`}>{t(mk)}</span>
                    ))}
                  </div>
                </div>
                {row.wrapActions ? <div className={s.dynActionsGroup}>{moreBtn}</div> : moreBtn}
              </article>
            );
          })}

          <div className={s.dynListLoading} role="status" aria-live="polite" aria-busy="true" aria-label={t('c01ListLoadingA11y')}>
            <span className={s.dynListLoadingIcon} aria-hidden />
          </div>
        </div>
      </div>

      <button
        type="button"
        className={s.pcUploadFab}
        aria-label={t('c01UploadFabAria')}
        onClick={(e) => {
          e.stopPropagation();
        }}
      >
        <span
          className={s.pcUploadFabIcon}
          style={{ maskImage: `url(${ICON_ADD})`, WebkitMaskImage: `url(${ICON_ADD})` }}
          aria-hidden
        />
      </button>

      <div
        className={classNames(s.popupOverlay, sortPopupOpen && s.popupOverlayVisible)}
        onClick={() => setSortPopupOpen(false)}
      >
        <div className={s.popupSheet} onClick={(e) => e.stopPropagation()}>
          <div className={s.popupHeader}>
            <h3 className={classNames('cnHeadlineMsStrong', s.popupTitle)}>{t('c01SortPopupTitle')}</h3>
            <button
              type="button"
              className={s.popupClose}
              onClick={() => setSortPopupOpen(false)}
              aria-label={t('c01FileMgmtCloseAria')}
            />
          </div>
          <div className={s.popupOptions}>
            {[
              { id: 'newToOld', label: t('c01SortOptionNewToOld') },
              { id: 'oldToNew', label: t('c01SortOptionOldToNew') },
              { id: 'largeToSmall', label: t('c01SortOptionLargeToSmall') },
              { id: 'smallToLarge', label: t('c01SortOptionSmallToLarge') },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={classNames(s.popupOption, 'cnHeadlineMs', currentSort === opt.id && s.popupOptionActive)}
                onClick={() => {
                  setCurrentSort(opt.id);
                  setSortPopupOpen(false);
                }}
              >
                <span className={s.popupOptionLabel}>{opt.label}</span>
                <span className={s.popupOptionCheck} aria-hidden />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={classNames(s.popupOverlay, typePopupOpen && s.popupOverlayVisible)}
        onClick={() => setTypePopupOpen(false)}
      >
        <div className={s.popupSheet} onClick={(e) => e.stopPropagation()}>
          <div className={s.popupHeader}>
            <h3 className={classNames('cnHeadlineMsStrong', s.popupTitle)}>{t('c01TypePopupTitle')}</h3>
            <button
              type="button"
              className={s.popupClose}
              onClick={() => setTypePopupOpen(false)}
              aria-label={t('c01FileMgmtCloseAria')}
            />
          </div>
          <div className={s.popupOptions}>
            {typeFilterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={classNames(s.popupOption, 'cnHeadlineMs', currentType === opt.id && s.popupOptionActive)}
                onClick={() => {
                  setCurrentType(opt.id);
                  setTypePopupOpen(false);
                }}
              >
                <span className={s.popupOptionLabel}>{opt.label}</span>
                <span className={s.popupOptionCheck} aria-hidden />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        className={classNames(s.popupOverlay, fileMgmtRow && s.popupOverlayVisible)}
        onClick={() => setFileMgmtRow(null)}
      >
        <div className={s.popupSheet} onClick={(e) => e.stopPropagation()}>
          {fileMgmtRow ? (
            <>
              <div className={s.fileMgmtHeader}>
                <RowIcon icon={fileMgmtRow.icon} />
                <div className={s.dynRowMain}>
                  <div className={classNames('cnHeadlineXsStrong', s.dynRowTitle)}>{t(fileMgmtRow.titleKey)}</div>
                  <div className={classNames('cnBodyS', s.dynRowMeta)}>
                    {fileMgmtRow.metaPartKeys.map((mk, idx) => (
                      <span key={`fm-meta-${idx}`}>{t(mk)}</span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  className={s.popupClose}
                  onClick={() => setFileMgmtRow(null)}
                  aria-label={t('c01FileMgmtCloseAria')}
                />
              </div>

              <div className={s.fileMgmtKbCard}>
                <div className={s.fileMgmtKbCardMain}>
                  <div className={classNames('cnBodyM', s.fileMgmtKbCardTitle)}>{t('c01FileMgmtKbTitle')}</div>
                  <div
                    className={classNames(
                      'cnBodyS',
                      s.fileMgmtKbCardStatus,
                      fileMgmtKbNeutral && s.fileMgmtKbCardStatusNeutral,
                    )}
                    role="status"
                    aria-live="polite"
                  >
                    {fileMgmtKbHideSpin ? null : <span className={s.fileMgmtKbCardSpin} aria-hidden />}
                    <span>{t(fileMgmtKbStatusTextKey)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={classNames(
                    'cnBodyS',
                    s.btnXs,
                    fileMgmtKbBtnDisabled ? s.btnXsDisabled : s.btnXsPrimary,
                  )}
                  disabled={fileMgmtKbBtnDisabled}
                  aria-disabled={fileMgmtKbBtnDisabled}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!fileMgmtKbBtnDisabled) setFileMgmtRow(null);
                  }}
                >
                  {t(fileMgmtKbBtnTextKey)}
                </button>
              </div>

              <div className={s.fileMgmtActionList} role="group" aria-label={t('c01FileMgmtActionListAria')}>
                <button
                  type="button"
                  className={classNames('cnBodyM', s.fileMgmtAction)}
                  onClick={() => setFileMgmtRow(null)}
                >
                  <span className={s.fileMgmtActionIcon} aria-hidden>
                    <img src={ICON_VIEW} alt="" width={20} height={20} />
                  </span>
                  <span>{t('c01FileMgmtActionPreview')}</span>
                </button>
                <button
                  type="button"
                  className={classNames('cnBodyM', s.fileMgmtAction)}
                  onClick={() => setFileMgmtRow(null)}
                >
                  <span className={s.fileMgmtActionIcon} aria-hidden>
                    <img src={ICON_MESSAGE} alt="" width={20} height={20} />
                  </span>
                  <span>{t('c01FileMgmtActionSendToChat')}</span>
                </button>
                <button
                  type="button"
                  className={classNames('cnBodyM', s.fileMgmtAction)}
                  onClick={() => {
                    setFileMgmtRow(null);
                    openDownloadDialog();
                  }}
                >
                  <span className={s.fileMgmtActionIcon} aria-hidden>
                    <img src={ICON_DOWNLOAD} alt="" width={20} height={20} />
                  </span>
                  <span>{t('c01FileMgmtActionDownload')}</span>
                </button>
                <button
                  type="button"
                  className={classNames('cnBodyM', s.fileMgmtAction, s.fileMgmtActionDanger)}
                  onClick={() => setFileMgmtRow(null)}
                >
                  <span className={s.fileMgmtActionIcon} aria-hidden>
                    <span className={s.fileMgmtActionIconMask} />
                  </span>
                  <span>{t('c01FileMgmtActionDelete')}</span>
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

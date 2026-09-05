import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Dialog as MobileDialog } from 'antd-mobile';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoButton from '@/components/ui/HojoButton';
import i18n from '@/i18n/i18next-config';
import s from '../c01-private-cloud/index.module.less';
import storageS from './index.module.less';
import { useC01TypeFilterOptions } from '../c01-type-filter-options';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';

export function pageConfig() {
  return {
    title: i18n.t('c01StorageSpacePageTitle', { ns: 'message-knowledge' }),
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
  wrapActions?: boolean;
  kbState?: KbState;
}

const SCHEDULE_ICON: IconKind = {
  kind: 'plate',
  src: `${OSS}/hojo-design/hojo-pa/icons/icon-system-schedule.svg`,
};

const MOCK_ROWS: DynRowModel[] = [
  {
    id: 'dyn-0',
    status: 'processing',
    titleKey: 'c01StorageRow1Title',
    metaPartKeys: ['c01Meta725kb', 'c01MetaLabelScheduleTasks', 'c01MetaTime0821'],
    icon: SCHEDULE_ICON,
  },
  {
    id: 'dyn-1',
    status: 'processing',
    titleKey: 'c01StorageRow2Title',
    metaPartKeys: ['c01Meta725kb', 'c01MetaLabelScheduleTasks', 'c01MetaTime0821'],
    icon: SCHEDULE_ICON,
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
    icon: { kind: 'thumb', src: `${OSS}/hojo-design/attraction/attraction010.jpg` },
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

export default function StorageSpaceListPage() {
  const { t } = useTranslation('message-knowledge');
  const typeFilterOptions = useC01TypeFilterOptions();
  const listItemCount = MOCK_ROWS.length;
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pullRef = useRef<HTMLDivElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  const [sortPopupOpen, setSortPopupOpen] = useState(false);
  const [typePopupOpen, setTypePopupOpen] = useState(false);
  const [currentSort, setCurrentSort] = useState('newToOld');
  const [currentType, setCurrentType] = useState('all');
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
        title={t('c01StorageSpacePageTitle')}
        backgroundColor="transparent"
        onBack={onBack}
        rightContent={headerRight}
      />

      <div ref={scrollRef} className={s.scrollContent}>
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

        <div
          className={s.dynListHeader}
          aria-label={t('c01StorageListHeaderAria', { count: listItemCount })}
        >
          <h2 className={classNames('cnHeadlineXsStrong', s.dynListHeaderTitle)}>
            {t('c01StorageListHeaderTitle', { count: listItemCount })}
          </h2>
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
          <div className={classNames(s.popupOptions, storageS.popupOptionsTypeFilter)}>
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

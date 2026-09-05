import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { history, useSearchParams } from 'ice';
import HojoPopup from '@/components/ui/HojoPopup';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoCardMorePopover, {
  HOJO_CARD_MORE_DELETE_ICON_SRC,
  HojoCardMorePopoverItem,
} from '@/components/ui/HojoCardMorePopover';
import { PaIconMore } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('k06PageTitle', { ns: 'message-knowledge' }),
  };
}

interface IAtom {
  content: string;
  source?: string;
}

interface IHub {
  hub_node?: { label: string };
  atoms_in_hub: IAtom[];
}

function sectionIdToIndex(sectionId: string): number {
  const m = String(sectionId).match(/^section-(\d+)$/);
  if (!m) return 0;
  const n = Number(m[1]);
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n - 1;
}

/** 与静态 HTML / k05 同源结构，便于后续替换为接口或 hubs.json */
const MOCK_HUBS_DATA: { hubs: IHub[] } = {
  hubs: [
    {
      hub_node: { label: '手冲咖啡' },
      atoms_in_hub: [
        {
          content: '典型的水洗处理豆，通常带有浓郁的茉莉花香和明亮的柠檬酸质。',
        },
        {
          content: 'SCA定义的理想可溶物质萃取比例区间，平衡的酸感与苦感。',
        },
        {
          content: '低温抑制甜感放大酸感，故手冲应比热冲深一度烘焙。',
        },
      ],
    },
    {
      hub_node: { label: '意式咖啡' },
      atoms_in_hub: [
        { content: '浓缩咖啡是意式咖啡的基础。' },
        { content: '奶泡的厚度影响口感与拉花表现。' },
      ],
    },
  ],
};

const workbenchMaskStyle: React.CSSProperties = {
  background: 'rgba(43, 45, 40, 0.4)',
};

export default function FragmentStationPage() {
  const { t } = useTranslation('message-knowledge');
  const [searchParams] = useSearchParams();
  const [hashSection, setHashSection] = useState('');
  const [navPopoverOpen, setNavPopoverOpen] = useState(false);
  const [openCardPopover, setOpenCardPopover] = useState<string | null>(null);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const workbenchPopupMount = useWorkbenchPopupMount();
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const [archiveSelected, setArchiveSelected] = useState<boolean[]>([true, true, true]);

  useEffect(() => {
    const onDocClick = () => {
      setNavPopoverOpen(false);
      setOpenCardPopover(null);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  useEffect(() => {
    const sync = () => {
      setHashSection((window.location.hash || '').replace(/^#/, '').trim());
    };
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  const sectionId = useMemo(() => {
    const fromQuery = (searchParams.get('section') || '').trim();
    return fromQuery || hashSection || 'section-1';
  }, [searchParams, hashSection]);

  const hubIndex = useMemo(() => sectionIdToIndex(sectionId), [sectionId]);

  const { atoms, loadError } = useMemo(() => {
    const { hubs } = MOCK_HUBS_DATA;
    const hub = hubs[hubIndex] ?? hubs[0];
    if (!hub) {
      return { atoms: [] as IAtom[], loadError: true };
    }
    const list = Array.isArray(hub.atoms_in_hub) ? hub.atoms_in_hub : [];
    return { atoms: list, loadError: false };
  }, [hubIndex]);

  const openArchiveSheet = useCallback(() => {
    setArchiveSelected([true, true, true]);
    setArchiveOpen(true);
    setNavPopoverOpen(false);
    setOpenCardPopover(null);
  }, []);

  const onOpenBatch = useCallback(() => {
    setNavPopoverOpen(false);
    setOpenCardPopover(null);
    history?.push('/knowledge/k10-batch-operations');
  }, []);

  const closeArchiveSheet = useCallback(() => setArchiveOpen(false), []);

  const isAllArchiveSelected = archiveSelected.every(Boolean);
  const hasAnyArchiveSelected = archiveSelected.some(Boolean);

  const toggleAllArchive = useCallback(() => {
    const next = !isAllArchiveSelected;
    setArchiveSelected((prev) => prev.map(() => next));
  }, [isAllArchiveSelected]);

  const toggleArchiveRow = useCallback((index: number) => {
    setArchiveSelected((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  }, []);

  const onBack = () => {
    window.history.back?.();
  };

  const displayAtoms = loadError
    ? [{ content: t('k05DataLoadError') }]
    : atoms;

  const archiveLocations = useMemo(
    () => [
      t('k06ArchiveSampleLocationLong'),
      t('k06ArchiveSampleLocationShort'),
      t('k06ArchiveSampleLocationShort'),
    ],
    [t],
  );

  /** 与样式 `.k06-archive-sheet-popup` 配套；内联属性配合 CSS 隐藏各层滚动条（避免 CSS Modules 类名不含子串导致选择器失效） */
  const archivePopupScrollHideStyle = {
    scrollbarWidth: 'none' as const,
    msOverflowStyle: 'none' as const,
  };

  const renderCardMoreMenu = (showDividerBeforeDelete: boolean) => (
    <>
      <HojoCardMorePopoverItem
        icon={<span className={s.popoverMoveIcon} aria-hidden />}
        onClick={(e) => {
          e.stopPropagation();
          openArchiveSheet();
        }}
      >
        {t('k10Move')}
      </HojoCardMorePopoverItem>
      {showDividerBeforeDelete ? <div className={s.popoverDivider} role="separator" /> : null}
      <HojoCardMorePopoverItem
        danger
        icon={<img src={HOJO_CARD_MORE_DELETE_ICON_SRC} alt="" width={24} height={24} />}
        onClick={(e) => {
          e.stopPropagation();
          setOpenCardPopover(null);
        }}
      >
        {t('k04DetailDelete')}
      </HojoCardMorePopoverItem>
    </>
  );

  const hojoPopupMountProps =
    popupMount != null
      ? {
          fullWidth: true as const,
          sheetNaturalHeight: true as const,
          getContainer: () => popupMount,
          containerStyle: { ...workbenchSheetPopupContainerStyle(), ...archivePopupScrollHideStyle },
        }
      : {
          fullWidth: true as const,
          sheetNaturalHeight: true as const,
          containerStyle: archivePopupScrollHideStyle,
        };

  return (
    <div ref={setPageRootEl} className={s.pageRoot}>
      <HojoHeader
        title={t('k06PageTitle')}
        backgroundColor="transparent"
        onBack={onBack}
        rightContent={
          <HojoCardMorePopover
            open={navPopoverOpen}
            onOpenChange={(next) => {
              setNavPopoverOpen(next);
              if (next) setOpenCardPopover(null);
            }}
            triggerAriaLabel={t('k04DetailNavMoreA11y')}
            wrapClassName={s.headerMoreWrap}
            triggerClassName={s.cardPopoverTrigger}
            trigger={<PaIconMore />}
          >
            <HojoCardMorePopoverItem
              icon={<span className={s.popoverSystemListIcon} aria-hidden />}
              onClick={(e) => {
                e.stopPropagation();
                onOpenBatch();
              }}
            >
              {t('k10ToolbarA11y')}
            </HojoCardMorePopoverItem>
          </HojoCardMorePopover>
        }
      />

      <div className={s.scrollContent}>
        <div className={s.hubCards}>
          {displayAtoms.length === 0 && !loadError ? (
            <div className={s.knowledgeCard}>
              <div className={s.cardHeader}>
                <div className={s.cardHeaderMain}>
                  <div className={s.cardTags}>
                    <span className={classNames(s.cardTag, s.cardTagType, 'cnBodyS')}>{t('k04TagInsight')}</span>
                    <span className={classNames(s.cardTag, 'cnBodyS')}>{t('k05TagViewpoint')}</span>
                  </div>
                  <h2 className={classNames(s.cardHeaderTitle, 'cnBodyM')}>{t('k04DetailEmptyFragments')}</h2>
                  <div className={classNames(s.cardMeta, 'cnBodyS')}>
                    {t('k04CardRecentUse', { time: '2016-09-12 23:00' })}
                  </div>
                </div>
                <HojoCardMorePopover
                  open={openCardPopover === 'empty'}
                  onOpenChange={(next) => {
                    setOpenCardPopover(next ? 'empty' : null);
                    if (next) setNavPopoverOpen(false);
                  }}
                  triggerAriaLabel={t('k04DetailNavMoreA11y')}
                  wrapClassName={s.cardPopoverWrap}
                  triggerClassName={s.cardPopoverTrigger}
                  trigger={<PaIconMore size={16} className={s.cardMoreIconSm} />}
                >
                  {renderCardMoreMenu(true)}
                </HojoCardMorePopover>
              </div>
            </div>
          ) : (
            displayAtoms.map((atom, idx) => {
              const key = `card-${idx}`;
              return (
                <div key={idx} className={s.knowledgeCard}>
                  <div className={s.cardHeader}>
                    <div className={s.cardHeaderMain}>
                      <div className={s.cardTags}>
                        <span className={classNames(s.cardTag, s.cardTagType, 'cnBodyS')}>{t('k04TagInsight')}</span>
                        <span className={classNames(s.cardTag, 'cnBodyS')}>{t('k05TagViewpoint')}</span>
                      </div>
                      <h2 className={classNames(s.cardHeaderTitle, 'cnBodyM')}>{atom.content}</h2>
                      <div className={classNames(s.cardMeta, 'cnBodyS')}>
                        {t('k04CardRecentUse', { time: '2016-09-12 23:00' })}
                      </div>
                    </div>
                    <HojoCardMorePopover
                      open={openCardPopover === key}
                      onOpenChange={(next) => {
                        setOpenCardPopover(next ? key : null);
                        if (next) setNavPopoverOpen(false);
                      }}
                      triggerAriaLabel={t('k04DetailNavMoreA11y')}
                      wrapClassName={s.cardPopoverWrap}
                      triggerClassName={s.cardPopoverTrigger}
                      trigger={<PaIconMore size={16} className={s.cardMoreIconSm} />}
                    >
                      {renderCardMoreMenu(false)}
                    </HojoCardMorePopover>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <HojoPopup
        visible={archiveOpen}
        showHeader
        closePosition="left"
        title={t('k04ArchivePopupTitle')}
        rightElement={
          <button type="button" className={classNames(s.archiveSheetHeaderAction, 'cnBodyM')} onClick={toggleAllArchive}>
            {isAllArchiveSelected ? t('k04ArchivePopupDeselectAll') : t('k04ArchivePopupSelectAll')}
          </button>
        }
        onClose={closeArchiveSheet}
        maskStyle={workbenchMaskStyle}
        {...hojoPopupMountProps}
        bodyStyle={archivePopupScrollHideStyle}
        className={classNames(s.knowledgePopupFont, s.archiveSheetHojoPopupBody, 'k06-archive-sheet-popup')}
      >
        <div className={s.archiveSheet}>
          <div className={s.actionPopupBody}>
            {archiveLocations.map((loc, i) => (
              <div key={i} className={s.archiveCard}>
                <div className={s.archiveCardLocationRow}>
                  <span className={classNames(s.archiveCardLocation, 'cnBodyS')}>{loc}</span>
                  <button
                    type="button"
                    className={classNames(s.archiveCardCheck, archiveSelected[i] && s.archiveCardCheckOn)}
                    aria-pressed={archiveSelected[i]}
                    onClick={() => toggleArchiveRow(i)}
                  />
                </div>
                <div className={s.cardTags}>
                  <span className={classNames(s.cardTag, s.cardTagType, 'cnBodyS')}>{t('k04TagFactAndConcept')}</span>
                  <span className={classNames(s.cardTag, 'cnBodyS')}>{t('k04TagDoc')}</span>
                </div>
                <p className={classNames(s.archiveCardBody, 'cnBodyM')}>{t('k06ArchiveBodySample')}</p>
                <div className={classNames(s.cardMeta, 'cnBodyS')}>
                  {t('k06ArchiveCreatedAt', { time: '2016-09-12 23:00' })}
                </div>
              </div>
            ))}
          </div>
          <div className={s.actionPopupFooter}>
            <button
              type="button"
              className={classNames(s.btnConfirm, 'cnBodyM')}
              disabled={!hasAnyArchiveSelected}
              onClick={() => {
                if (!hasAnyArchiveSelected) return;
                closeArchiveSheet();
              }}
            >
              {t('k04ArchivePopupConfirm')}
            </button>
          </div>
        </div>
      </HojoPopup>
    </div>
  );
}

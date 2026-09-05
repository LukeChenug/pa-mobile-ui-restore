import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { history, useSearchParams } from 'ice';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import HojoCardMorePopover, {
  HOJO_CARD_MORE_DELETE_ICON_SRC,
  HojoCardMorePopoverItem,
} from '@/components/ui/HojoCardMorePopover';
import { PaIconEdit, PaIconMore } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';
const TAG_ICON = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-tag.svg`;
const SOURCE_ICON = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-speak-16.svg`;
const RENAME_HUB_MAX_LENGTH = 50;

export function pageConfig() {
  return {
    title: i18n.t('k05PageTitle', { ns: 'message-knowledge' }),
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

/** 与静态 HTML 同源结构，便于后续替换为接口或 hubs.json */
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

export default function KnowledgeVeinFragmentsPage() {
  const { t } = useTranslation('message-knowledge');
  const [searchParams] = useSearchParams();
  const [hashSection, setHashSection] = useState('');
  const [moreVisible, setMoreVisible] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [renameDraft, setRenameDraft] = useState('');
  const [hubTitleOverride, setHubTitleOverride] = useState<string | null>(null);
  const renameInputRef = useRef<HTMLInputElement | null>(null);
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;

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

  const { hubTitle, atoms, loadError } = useMemo(() => {
    const { hubs } = MOCK_HUBS_DATA;
    const hub = hubs[hubIndex] ?? hubs[0];
    if (!hub) {
      return {
        hubTitle: t('k05DataLoadError'),
        atoms: [] as IAtom[],
        loadError: true,
      };
    }
    const title = hub.hub_node?.label ?? '-';
    const list = Array.isArray(hub.atoms_in_hub) ? hub.atoms_in_hub : [];
    return { hubTitle: title, atoms: list, loadError: false };
  }, [hubIndex, t]);

  const displayHubTitle = hubTitleOverride ?? hubTitle;

  useEffect(() => {
    setHubTitleOverride(null);
  }, [hubIndex]);

  const renameTrimmed = renameDraft.trim();
  const canSubmitRename = renameTrimmed.length > 0;

  const onBack = () => {
    window.history.back?.();
  };

  const onOpenRename = useCallback(() => {
    setMoreVisible(false);
    setRenameDraft(displayHubTitle.slice(0, RENAME_HUB_MAX_LENGTH));
    setRenameOpen(true);
  }, [displayHubTitle]);

  const onClearRenameDraft = useCallback(() => {
    setRenameDraft('');
    renameInputRef.current?.focus();
  }, []);

  const onCloseRename = useCallback(() => {
    setRenameOpen(false);
  }, []);

  const onSubmitRename = useCallback(() => {
    if (!canSubmitRename) return;
    setHubTitleOverride(renameTrimmed);
    setRenameOpen(false);
  }, [canSubmitRename, renameTrimmed]);

  const onOpenBatch = useCallback(() => {
    setMoreVisible(false);
    history?.push('/knowledge/k10-batch-operations');
  }, []);

  const sheetPopupProps = useMemo(
    () => ({
      fullWidth: true as const,
      sheetNaturalHeight: true as const,
      showHeader: true as const,
      getContainer: popupMount ? () => popupMount : undefined,
      containerStyle: {
        ...workbenchSheetPopupContainerStyle(),
      },
      maskStyle: { background: 'rgba(43, 45, 40, 0.4)' },
    }),
    [popupMount],
  );

  /** 与 k04 全部筛选弹窗同源：Upload Popup + 右侧关闭 */
  const renameSheetPopupProps = useMemo(
    () => ({
      ...sheetPopupProps,
      type: 'close' as const,
    }),
    [sheetPopupProps],
  );

  const displayAtoms = loadError
    ? [{ content: t('k05DataLoadError') }]
    : atoms;

  return (
    <div ref={setPageRootEl} className={s.pageRoot}>
      <HojoHeader
        backgroundColor="transparent"
        onBack={onBack}
        rightContent={
          <div className={s.headerMoreWrap}>
            <HojoCardMorePopover
              open={moreVisible}
              onOpenChange={setMoreVisible}
              triggerAriaLabel={t('k04DetailNavMoreA11y')}
              trigger={<PaIconMore />}
            >
              <HojoCardMorePopoverItem icon={<PaIconEdit size={16} />} onClick={onOpenRename}>
                {t('k05RenameHub')}
              </HojoCardMorePopoverItem>
              <HojoCardMorePopoverItem
                icon={<span className={s.popoverSystemListIcon} aria-hidden />}
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenBatch();
                }}
              >
                {t('k10ToolbarA11y')}
              </HojoCardMorePopoverItem>
              <HojoCardMorePopoverItem
                danger
                icon={<img src={HOJO_CARD_MORE_DELETE_ICON_SRC} alt="" width={24} height={24} />}
                onClick={(e) => {
                  e.stopPropagation();
                  setMoreVisible(false);
                }}
              >
                {t('k04DetailDelete')}
              </HojoCardMorePopoverItem>
            </HojoCardMorePopover>
          </div>
        }
      />

      <div className={s.scrollContent}>
        <div className={s.heroSection}>
          <div className={s.titleRow}>
            <img className={s.hashTagIcon} src={TAG_ICON} alt="" width={24} height={24} />
            <div>
              <h1 className={classNames(s.hubTitle, 'cnHeadlineCustom')}>{displayHubTitle}</h1>
              <div className={s.hubCountRow}>
                <span className={classNames(s.hubCount, 'cnBodyM')}>
                  {t('k04DetailSectionFragmentsCount', { count: atoms.length })}
                </span>
              </div>
            </div>
          </div>
        </div>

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
              </div>
              <div className={s.cardFooter}>
                <img className={s.sourceIcon} src={SOURCE_ICON} alt="" width={16} height={16} />
                <span className="cnBodyS">{t('k04CardSource', { source: t('k05DefaultSourceBook') })}</span>
              </div>
            </div>
          ) : (
            displayAtoms.map((atom, idx) => (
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
                </div>
                <div className={s.cardFooter}>
                  <img className={s.sourceIcon} src={SOURCE_ICON} alt="" width={16} height={16} />
                  <span className="cnBodyS">
                    {t('k04CardSource', {
                      source: atom.source ?? t('k05DefaultSourceBook'),
                    })}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <HojoPopup
        {...renameSheetPopupProps}
        visible={renameOpen}
        onClose={onCloseRename}
        title={t('k05RenameHub')}
        className={classNames(s.detailSheetPopupFont, s.renameSheetHojoPopupBody)}
        closeButtonClassName={s.closeBtnSurface}
      >
        <div className={s.renameSheetScroll}>
          <div className={s.renameInputWrap}>
            <div className={s.renameInputRow}>
              <input
                ref={renameInputRef}
                type="text"
                className={classNames('cnBodyM', s.renameInput)}
                value={renameDraft}
                maxLength={RENAME_HUB_MAX_LENGTH}
                onChange={(e) => setRenameDraft(e.target.value)}
                placeholder={t('k05RenameHubPlaceholder')}
              />
              <div className={s.renameInputSuffix}>
                <span
                  className={classNames(
                    s.renameInputCount,
                    'cnBodyS',
                    renameDraft.length >= RENAME_HUB_MAX_LENGTH && s.renameInputCountLimit,
                  )}
                  aria-live="polite"
                >
                  {renameDraft.length}/{RENAME_HUB_MAX_LENGTH}
                </span>
                {renameDraft.length > 0 ? (
                  <button
                    type="button"
                    className={s.renameInputClear}
                    aria-label={t('k05RenameHubClearAria')}
                    onClick={onClearRenameDraft}
                  >
                    <HojoRemoteSvgIcon
                      url="/assets/pa/icon/system/system-close.svg"
                      color="var(--text-secondary)"
                      style={{ fontSize: 12 }}
                    />
                  </button>
                ) : null}
              </div>
            </div>
          </div>
          <div className={s.renameFooter}>
            <button
              type="button"
              className={classNames(
                s.renameFooterBtn,
                s.renameFooterBtnConfirm,
                'cnHeadlineMs',
                !canSubmitRename && s.renameFooterBtnDisabled,
              )}
              disabled={!canSubmitRename}
              onClick={onSubmitRename}
            >
              {t('k10Done')}
            </button>
          </div>
        </div>
      </HojoPopup>
    </div>
  );
}

import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { history } from 'ice';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoPopup from '@/components/ui/HojoPopup';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import i18n from '@/i18n/i18next-config';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import s from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';
const TAG_ICON = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-tag.svg`;
const FOLDER_ICON = `${OSS}/hojo-design/hojo-pa/icons/pa-file-folder.svg`;
const SOURCE_ICON = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-speak-16.svg`;

const workbenchMaskStyle: React.CSSProperties = {
  background: 'rgba(43, 45, 40, 0.4)',
};

export function pageConfig() {
  return {
    title: i18n.t('k10PageTitle', { ns: 'message-knowledge' }),
  };
}

interface IFragmentRow {
  id: string;
  titleKey: string;
}

interface IHubRow {
  id: string;
  titleKey: string;
  disabled?: boolean;
}

interface IKbRow {
  id: string;
  titleKey: string;
  isCurrent?: boolean;
}

const MOCK_FRAGMENTS: IFragmentRow[] = [
  { id: '1', titleKey: 'k10Fragment1Title' },
  { id: '2', titleKey: 'k10Fragment2Title' },
  { id: '3', titleKey: 'k10Fragment3Title' },
  { id: '4', titleKey: 'k10Fragment4Title' },
  { id: '5', titleKey: 'k10Fragment5Title' },
];

const MOCK_HUB_ROWS: IHubRow[] = [
  { id: 'h1', titleKey: 'k10HubGrowthAgent' },
  { id: 'h2', titleKey: 'k10HubTechBarrier' },
  { id: 'h3', titleKey: 'k10HubUserMindset' },
  { id: 'h4', titleKey: 'k10HubPrivacyTrust' },
  { id: 'h5', titleKey: 'k10HubPrivacyTrust2' },
  { id: 'h6', titleKey: 'k10HubGrowthModel', disabled: true },
  { id: 'h7', titleKey: 'k10HubPrivacyTrust3' },
];

const MOCK_KB_ROWS: IKbRow[] = [
  { id: 'kb1', titleKey: 'k10KbThinkaloud', isCurrent: true },
  { id: 'kb2', titleKey: 'k10Kb2' },
  { id: 'kb3', titleKey: 'k10Kb22' },
  { id: 'kb4', titleKey: 'k10Kb42' },
  { id: 'kb5', titleKey: 'k10Kb52' },
];

function RowCheckButton({
  checked,
  label,
  onToggle,
  className,
}: {
  checked: boolean;
  label: string;
  onToggle: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      className={classNames(s.rowCheck, checked && s.rowCheckOn, className)}
      aria-label={label}
      aria-pressed={checked}
      onClick={onToggle}
    >
      <span className={s.rowCheckCircle} aria-hidden />
    </button>
  );
}

export default function KnowledgeBatchOperationsK10Page() {
  const { t: translate } = useTranslation('message-knowledge');
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const workbenchPopupMount = useWorkbenchPopupMount();
  const popupMount = workbenchPopupMount ?? pageRootEl;

  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(MOCK_FRAGMENTS.map((row) => row.id)),
  );
  const [moveOpen, setMoveOpen] = useState(false);
  const [isKbLayer, setIsKbLayer] = useState(false);
  const [selectedHubId, setSelectedHubId] = useState<string | null>(null);
  const [currentKbId, setCurrentKbId] = useState('kb1');

  const selectedCount = selectedIds.size;
  const totalCount = MOCK_FRAGMENTS.length;
  const allChecked = selectedCount === totalCount && totalCount > 0;
  const hasSelection = selectedCount > 0;

  const defaultHubTitleKey = useMemo(
    () => MOCK_HUB_ROWS.find((row) => row.disabled)?.titleKey ?? 'k10HubGrowthModel',
    [],
  );

  const breadcrumbCurrentKey = useMemo(() => {
    if (selectedHubId) {
      return MOCK_HUB_ROWS.find((row) => row.id === selectedHubId)?.titleKey ?? defaultHubTitleKey;
    }
    return defaultHubTitleKey;
  }, [selectedHubId, defaultHubTitleKey]);

  /** 与 k04-knowledge-detail 筛选弹窗 `sheetPopupProps` / `filterSheetPopupProps` 同源 */
  const moveSheetPopupProps = useMemo(
    () => ({
      fullWidth: true as const,
      sheetNaturalHeight: true as const,
      showHeader: true as const,
      type: 'close' as const,
      getContainer: popupMount ? () => popupMount : undefined,
      containerStyle: {
        ...workbenchSheetPopupContainerStyle(),
      },
      maskStyle: workbenchMaskStyle,
    }),
    [popupMount],
  );

  const toggleRow = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const toggleSelectAll = useCallback(() => {
    setSelectedIds((prev) => {
      if (prev.size === totalCount) return new Set();
      return new Set(MOCK_FRAGMENTS.map((row) => row.id));
    });
  }, [totalCount]);

  const onDone = useCallback(() => {
    history?.push('/knowledge/k05-knowledge-fragments');
  }, []);

  const resetMoveSelection = useCallback(() => {
    setSelectedHubId(null);
    setIsKbLayer(false);
  }, []);

  const openMovePopup = useCallback(() => {
    if (!hasSelection) return;
    resetMoveSelection();
    setMoveOpen(true);
  }, [hasSelection, resetMoveSelection]);

  const closeMovePopup = useCallback(() => {
    setMoveOpen(false);
    resetMoveSelection();
  }, [resetMoveSelection]);

  const showKbLayer = useCallback(() => {
    setIsKbLayer(true);
  }, []);

  const showHubLayer = useCallback(() => {
    setIsKbLayer(false);
    setSelectedHubId(null);
  }, []);

  const onSelectHub = useCallback((row: IHubRow) => {
    if (row.disabled) return;
    setSelectedHubId((prev) => (prev === row.id ? null : row.id));
  }, []);

  const onSelectKb = useCallback((row: IKbRow) => {
    setCurrentKbId(row.id);
    showHubLayer();
  }, [showHubLayer]);

  const moveSubmitEnabled = !isKbLayer && selectedHubId != null;

  return (
    <div ref={setPageRootEl} className={s.pageRoot} data-theme="light">
      <HojoHeader
        showBack
        onBack={toggleSelectAll}
        backContent={<span className={classNames(s.selectAllCircle, allChecked && s.selectAllCircleOn)} aria-hidden />}
        title={translate('k10SelectedCount', { count: selectedCount })}
        titleClassName="cnHeadlineMsStrong"
        rightContent={
          <button type="button" className={classNames(s.doneBtn, 'cnHeadlineMs')} onClick={onDone}>
            {translate('k10Done')}
          </button>
        }
        backgroundColor="var(--container-primary)"
      />

      <main className={s.sortList} aria-label={translate('k10ListA11y')}>
        {MOCK_FRAGMENTS.map((row) => {
          const checked = selectedIds.has(row.id);
          const title = translate(row.titleKey);
          return (
            <article key={row.id} className={s.sortRow}>
              <RowCheckButton
                checked={checked}
                label={translate('k10SelectFragmentA11y', { title })}
                onToggle={() => toggleRow(row.id)}
              />
              <div className={s.sortRowBody}>
                <div className={s.knowledgeCard}>
                  <div className={s.cardHeader}>
                    <div className={s.cardHeaderMain}>
                      <div className={s.cardTags}>
                        <span className={classNames(s.cardTag, s.cardTagType, 'cnBodyS')}>
                          {translate('k04TagInsight')}
                        </span>
                        <span className={classNames(s.cardTag, 'cnBodyS')}>{translate('k05TagViewpoint')}</span>
                      </div>
                      <h2 className={classNames(s.cardHeaderTitle, 'cnBodyM')}>{title}</h2>
                      <div className={classNames(s.cardMeta, 'cnBodyS')}>
                        {translate('k04CardRecentUse', { time: '2016-09-12 23:00' })}
                      </div>
                    </div>
                  </div>
                  <div className={s.cardFooter}>
                    <img className={s.sourceIcon} src={SOURCE_ICON} alt="" width={16} height={16} />
                    <span className="cnBodyS">
                      {translate('k04CardSource', { source: translate('k05DefaultSourceBook') })}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </main>

      <footer className={s.sortToolbar} aria-label={translate('k10ToolbarA11y')}>
        <button type="button" className={s.sortToolbarAction} disabled={!hasSelection} aria-label={translate('k10DeleteA11y')}>
          <span className={s.sortToolbarIcon} aria-hidden>
            <span className={classNames(s.sortToolbarGlyph, s.sortToolbarGlyphDelete)} />
          </span>
          <span className={classNames(s.sortToolbarLabel, 'cnBodyS')}>{translate('k10Delete')}</span>
        </button>
        <button
          type="button"
          className={s.sortToolbarAction}
          disabled={!hasSelection}
          aria-label={translate('k10MoveA11y')}
          onClick={openMovePopup}
        >
          <span className={s.sortToolbarIcon} aria-hidden>
            <span className={classNames(s.sortToolbarGlyph, s.sortToolbarGlyphMove)} />
          </span>
          <span className={classNames(s.sortToolbarLabel, 'cnBodyS')}>{translate('k10Move')}</span>
        </button>
        <button type="button" className={s.sortToolbarAction} disabled={!hasSelection} aria-label={translate('k10ArchiveA11y')}>
          <span className={s.sortToolbarIcon} aria-hidden>
            <span className={classNames(s.sortToolbarGlyph, s.sortToolbarGlyphArchive)} />
          </span>
          <span className={classNames(s.sortToolbarLabel, 'cnBodyS')}>{translate('k10Archive')}</span>
        </button>
      </footer>

      <HojoPopup
        {...moveSheetPopupProps}
        visible={moveOpen}
        onClose={closeMovePopup}
        title={translate('k10MovePopupTitle')}
        className={classNames(s.knowledgePopupFont, s.moveSheetHojoPopupBody)}
        closeButtonClassName={s.closeBtnSurface}
      >
        <div className={s.moveSheetScroll}>
          {!isKbLayer ? (
            <>
              <nav className={classNames(s.moveHubBreadcrumb, 'cnBodyS')} aria-label={translate('k10BreadcrumbA11y')}>
                <button
                  type="button"
                  className={s.moveHubBreadcrumbParent}
                  aria-label={translate('k10KbListA11y')}
                  aria-expanded={isKbLayer}
                  onClick={showKbLayer}
                >
                  {translate('k10KbParent')}
                </button>
                <span className={s.moveHubBreadcrumbSep} aria-hidden>
                  /
                </span>
                <span className={s.moveHubBreadcrumbCurrent}>{translate(breadcrumbCurrentKey)}</span>
              </nav>
              <div className={s.moveHubList} role="list">
                {MOCK_HUB_ROWS.map((row) => {
                  const selected = selectedHubId === row.id;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      className={classNames(s.moveHubRow, selected && s.moveHubRowSelected)}
                      role="listitem"
                      disabled={row.disabled}
                      aria-pressed={selected}
                      onClick={() => onSelectHub(row)}
                    >
                      <span className={s.moveHubRowIconWrap} aria-hidden>
                        <img className={s.moveHubRowIcon} src={TAG_ICON} alt="" />
                      </span>
                      <span className={s.moveHubRowText}>
                        <span className={classNames(s.moveHubRowTitle, 'cnHeadlineMs')}>{translate(row.titleKey)}</span>
                        <span className={classNames(s.moveHubRowMeta, 'cnBodyS')}>
                          {translate('k10UpdatedAt', { date: '2026-03-23' })}
                        </span>
                      </span>
                      <span className={classNames(s.moveHubRowCheck, selected && s.moveHubRowCheckOn)} aria-hidden />
                    </button>
                  );
                })}
              </div>
              <div className={s.moveSheetFooter}>
                <button
                  type="button"
                  className={classNames(
                    s.moveSheetFooterBtn,
                    s.moveSheetFooterBtnConfirm,
                    'cnHeadlineMs',
                    !moveSubmitEnabled && s.moveSheetFooterBtnDisabled,
                  )}
                  disabled={!moveSubmitEnabled}
                  onClick={() => {
                    if (!moveSubmitEnabled) return;
                    closeMovePopup();
                  }}
                >
                  {translate('k10MoveSubmit')}
                </button>
              </div>
            </>
          ) : (
            <div className={s.moveHubList} role="list" aria-label={translate('k10KbListA11y')}>
              {MOCK_KB_ROWS.map((row) => (
                <button
                  key={row.id}
                  type="button"
                  className={classNames(s.moveHubRow, s.moveKbRow, currentKbId === row.id && s.moveKbRowCurrent)}
                  role="listitem"
                  onClick={() => onSelectKb(row)}
                >
                  <span className={s.moveHubRowIconWrap} aria-hidden>
                    <img className={s.moveHubRowIcon} src={FOLDER_ICON} alt="" />
                  </span>
                  <span className={s.moveHubRowText}>
                    <span className={classNames(s.moveHubRowTitle, 'cnHeadlineMs')}>{translate(row.titleKey)}</span>
                    <span className={classNames(s.moveHubRowMeta, 'cnBodyS')}>
                      {translate('k10UpdatedAt', { date: '2026-03-23' })}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </HojoPopup>
    </div>
  );
}

import React, { useCallback, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from '../document-edit-chapters/index.module.less';
import w from '../document-edit-widgets/index.module.less';
import o from './index.module.less';

const ICON_BASE = '/assets/pa/icon/system';
const ICON_COLOR = 'var(--icon-primary)';
const ICON_COLOR_ERROR = 'var(--text-error-default)';
const DISABLED_TEXT_COLOR = 'var(--text-primary-disabled)';
const CHART_IMAGE = '/assets/desktop/document-edit/chart-candlestick.png';
const RAIL_LOGO = '/assets/pa/icon/business/business-logo-crspy.svg';
const RAIL_AVATAR = '/assets/desktop-calendar/rail-avatar.png';

const RAIL_ICONS = [
  'system-new-chat',
  'system-file',
  'system-research',
  'system-private-cloud',
  'system-knowledge-state',
  'system-calendar',
] as const;

const DOC_FILE_ICONS = {
  md: 'system-file-pdf',
  word: 'system-file-word',
  pdf: 'system-file',
} as const;

const DRIVING_FACTOR_KEYS = ['factor1', 'factor2', 'factor3', 'factor4'] as const;

type TRefDocStatus = 'done' | 'uploading' | 'error';

type TRefDoc = {
  id: string;
  icon: string;
  nameKey: 'fileMdName' | 'fileDocName' | 'filePdfFailedName';
  status: TRefDocStatus;
};

type TRefLinkStatus = 'done' | 'uploading' | 'error';

type TRefLink = {
  id: string;
  titleKey?: 'linkTitleSample';
  descriptionKey?: 'linkDescSample';
  urlKey?: 'linkUrlSample';
  status: TRefLinkStatus;
};

const INITIAL_REF_DOCS: TRefDoc[] = [
  { id: 'md', icon: DOC_FILE_ICONS.md, nameKey: 'fileMdName', status: 'done' },
  { id: 'word', icon: DOC_FILE_ICONS.word, nameKey: 'fileDocName', status: 'uploading' },
  { id: 'pdf', icon: DOC_FILE_ICONS.pdf, nameKey: 'filePdfFailedName', status: 'error' },
];

const INITIAL_REF_LINKS: TRefLink[] = [
  { id: 'link-title', titleKey: 'linkTitleSample', descriptionKey: 'linkDescSample', status: 'done' },
  { id: 'link-parsing', urlKey: 'linkUrlSample', status: 'uploading' },
  { id: 'link-error', urlKey: 'linkUrlSample', status: 'error' },
];

const OVERVIEW_FIELDS = [
  { labelKey: 'fieldOverview', contentKey: 'fieldOverviewContent', tall: true },
  { labelKey: 'fieldAudience', contentKey: 'fieldAudienceContent', tall: false },
  { labelKey: 'fieldGoal', contentKey: 'fieldGoalContent', tall: true },
  { labelKey: 'fieldLength', contentKey: 'fieldLengthContent', tall: false },
  { labelKey: 'fieldTone', contentKey: 'fieldToneContent', tall: false },
  { labelKey: 'fieldLanguage', contentKey: 'fieldLanguageContent', tall: false },
] as const;

const UPDATING_OVERVIEW_FIELDS = [
  { labelKey: 'fieldOverview', placeholderKey: 'fieldOverviewPlaceholder', tall: true },
  { labelKey: 'fieldAudience', placeholderKey: 'fieldAudiencePlaceholder', tall: false },
  { labelKey: 'fieldGoal', placeholderKey: 'fieldGoalPlaceholder', tall: true },
  { labelKey: 'fieldLength', placeholderKey: 'fieldLengthPlaceholder', tall: false },
  { labelKey: 'fieldTone', placeholderKey: 'fieldTonePlaceholder', tall: false },
  { labelKey: 'fieldLanguage', placeholderKey: 'fieldLanguagePlaceholder', tall: false },
] as const;

type TEditTab = 'chapters' | 'overview' | 'ai';

const TAB_ITEMS: { id: TEditTab; labelKey: 'tabChapters' | 'tabOverview' | 'tabAi' }[] = [
  { id: 'chapters', labelKey: 'tabChapters' },
  { id: 'overview', labelKey: 'tabOverview' },
  { id: 'ai', labelKey: 'tabAi' },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'document-edit-overview' }),
  };
}

function IconRail() {
  return (
    <aside className={s.rail} aria-label="Navigation">
      <div className={s.windowControls} aria-hidden>
        <span className={classNames(s.dot, s.red)} />
        <span className={classNames(s.dot, s.yellow)} />
        <span className={classNames(s.dot, s.green)} />
      </div>
      <img src={RAIL_LOGO} alt="" className={s.railLogo} decoding="async" />
      <nav className={s.railNav}>
        {RAIL_ICONS.map((name) => (
          <span key={name} className={s.railIconWrap}>
            <HojoRemoteSvgIcon
              url={`${ICON_BASE}/${name}.svg`}
              color="var(--icon-primary)"
              className={s.railIcon}
            />
          </span>
        ))}
      </nav>
      <img src={RAIL_AVATAR} alt="" className={s.railAvatar} width={28} height={28} decoding="async" />
    </aside>
  );
}

function DocToolbarOutlineButton({ icon, label }: { icon: string; label: string }) {
  return (
    <button type="button" className={classNames(s.outlineBtn, o.docToolbarOutlineBtn)} aria-label={label}>
      <HojoRemoteSvgIcon
        url={`${ICON_BASE}/${icon}.svg`}
        className={classNames(s.outlineBtnIcon, o.docToolbarOutlineBtnIcon)}
      />
      <span className={classNames('cnBodyS', s.outlineBtnLabel)}>{label}</span>
    </button>
  );
}

function OutlineButton({ icon, label, disabled }: { icon: string; label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      className={classNames(w.outlineBtn, disabled && w.outlineBtnDisabled)}
      aria-label={label}
      disabled={disabled}
    >
      <HojoRemoteSvgIcon
        url={`${ICON_BASE}/${icon}.svg`}
        className={w.outlineBtnIcon}
      />
      <span className={classNames('cnBodyS', w.outlineBtnLabel)}>{label}</span>
    </button>
  );
}

function ChartOutlineButton({
  icon,
  label,
  disabled,
  dimmedWithBody,
}: {
  icon: string;
  label: string;
  disabled?: boolean;
  /** 调整生效中：icon textSecondary，文字 textPrimary */
  dimmedWithBody?: boolean;
}) {
  const showDisabledStyle = disabled && !dimmedWithBody;

  return (
    <button
      type="button"
      className={classNames(w.outlineBtn, showDisabledStyle && w.outlineBtnDisabled)}
      disabled={disabled}
    >
      <HojoRemoteSvgIcon
        url={`${ICON_BASE}/${icon}.svg`}
        color={
          showDisabledStyle
            ? DISABLED_TEXT_COLOR
            : dimmedWithBody
              ? 'var(--text-secondary)'
              : undefined
        }
        className={w.outlineBtnIcon}
      />
      <span
        className={classNames(
          'cnBodyS',
          w.outlineBtnLabel,
          o.chartOutlineBtnLabel,
          dimmedWithBody && o.chartOutlineBtnLabelDimmed,
        )}
      >
        {label}
      </span>
    </button>
  );
}

function EditableTableGuide({
  t,
  aiAdjustLabel,
  downloadLabel,
}: {
  t: (key: string) => string;
  aiAdjustLabel: string;
  downloadLabel: string;
}) {
  return (
    <div className={o.tableGuideBlock}>
      <table className={o.tableGuide}>
        <thead>
          <tr>
            <th className={classNames('cnBodyS', o.tableGuideTh)} scope="col">
              {t('tableColFunction')}
            </th>
            <th className={classNames('cnBodyS', o.tableGuideTh)} scope="col">
              {t('tableColDescription')}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={classNames('cnBodyS', o.tableGuideTd)}>{t('tableRowAddDeleteFn')}</td>
            <td className={classNames('cnBodyS', o.tableGuideTd)}>{t('tableRowAddDeleteDesc')}</td>
          </tr>
          <tr>
            <td className={classNames('cnBodyS', o.tableGuideTd)}>{t('tableRowMergeFn')}</td>
            <td className={classNames('cnBodyS', o.tableGuideTd)}>{t('tableRowMergeDesc')}</td>
          </tr>
        </tbody>
      </table>
      <div className={o.tableGuideActions}>
        <ChartOutlineButton icon="system-edit-outline" label={aiAdjustLabel} />
        <ChartOutlineButton icon="system-download-alt" label={downloadLabel} />
      </div>
    </div>
  );
}

function DrivingFactorsBlock({
  title,
  factorKeys,
  t,
  children,
  className,
}: {
  title: string;
  factorKeys: readonly string[];
  t: (key: string) => string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={classNames(s.drivingBlock, className)}>
      <div className={s.drivingTextBlock}>
        <h3 className={classNames('cnHeadlineMsStrong', s.drivingTitle)}>{title}</h3>
        <ul className={classNames('cnBodyL', s.drivingList)}>
          {factorKeys.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
      </div>
      {children}
    </section>
  );
}

function OverviewFieldBlock({
  label,
  content,
  placeholder,
  tall,
  showChevron,
}: {
  label: string;
  content?: string;
  placeholder?: string;
  tall?: boolean;
  showChevron?: boolean;
}) {
  const isPlaceholder = Boolean(placeholder);

  return (
    <div className={w.fieldGroup}>
      <p className={classNames('cnHeadlineXsStrong', w.fieldLabel)}>{label}</p>
      <div
        className={classNames(
          w.fieldBox,
          tall ? w.fieldBoxTall : w.fieldBoxShort,
          showChevron && o.fieldBoxWithChevron,
        )}
      >
        <p className={classNames('cnBodyM', w.fieldContent, isPlaceholder && o.fieldPlaceholder)}>
          {placeholder ?? content}
        </p>
        {showChevron ? (
          <HojoRemoteSvgIcon
            url={`${ICON_BASE}/system-chevron-right.svg`}
            color={DISABLED_TEXT_COLOR}
            className={o.fieldChevron}
          />
        ) : null}
      </div>
    </div>
  );
}

function LinkIconBadge() {
  return (
    <span className={w.linkIconBadge} aria-hidden>
      <span className={w.linkIconBadgeInner}>
        <HojoRemoteSvgIcon
          url={`${ICON_BASE}/system-link.svg`}
          color="var(--icon-inverse)"
          className={w.linkIconBadgeGlyph}
        />
      </span>
    </span>
  );
}

function IconActionButton({ icon, label, disabled }: { icon: string; label: string; disabled?: boolean }) {
  return (
    <button type="button" className={w.iconOnlyBtn} aria-label={label} disabled={disabled}>
      <HojoRemoteSvgIcon
        url={`${ICON_BASE}/${icon}.svg`}
        color={disabled ? DISABLED_TEXT_COLOR : undefined}
        className={w.iconOnlyBtnGlyph}
      />
    </button>
  );
}

function DocRow({
  icon,
  name,
  error,
  trailing,
  progress,
  iconColor = ICON_COLOR,
  onProgressComplete,
}: {
  icon: string;
  name: string;
  error?: boolean;
  trailing?: React.ReactNode;
  progress?: boolean;
  iconColor?: string;
  onProgressComplete?: () => void;
}) {
  const handleProgressAnimationEnd = useCallback(
    (event: React.AnimationEvent<HTMLSpanElement>) => {
      if (event.currentTarget !== event.target) return;
      onProgressComplete?.();
    },
    [onProgressComplete],
  );

  return (
    <div className={classNames(w.docRow, progress && w.docRowProgress, error && w.docRowError)}>
      {progress ? (
        <span
          className={w.docRowProgressBar}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={name}
          onAnimationEnd={handleProgressAnimationEnd}
        />
      ) : null}
      <div className={w.docRowMain}>
        <HojoRemoteSvgIcon url={`${ICON_BASE}/${icon}.svg`} color={iconColor} className={w.docRowIcon} />
        <div className={w.docRowLabelGroup}>
          <p className={classNames('cnBodyMTight', w.docRowName, error && w.docRowNameError)}>{name}</p>
          {error ? (
            <HojoRemoteSvgIcon
              url={`${ICON_BASE}/system-recommend-tag.svg`}
              color={ICON_COLOR_ERROR}
              className={w.docRowErrorHint}
            />
          ) : null}
        </div>
      </div>
      {trailing}
    </div>
  );
}

function LinkRow({
  title,
  description,
  url,
  error,
  progress,
  trailing,
  onProgressComplete,
}: {
  title?: string;
  description?: string;
  url?: string;
  error?: boolean;
  progress?: boolean;
  trailing?: React.ReactNode;
  onProgressComplete?: () => void;
}) {
  const displayText = title ?? url ?? '';

  const handleProgressAnimationEnd = useCallback(
    (event: React.AnimationEvent<HTMLSpanElement>) => {
      if (event.currentTarget !== event.target) return;
      onProgressComplete?.();
    },
    [onProgressComplete],
  );

  return (
    <div className={classNames(w.linkRow, progress && w.linkRowProgress, error && w.linkRowError)}>
      {progress ? (
        <span
          className={w.linkRowProgressBar}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={displayText}
          onAnimationEnd={handleProgressAnimationEnd}
        />
      ) : null}
      <div className={w.linkRowBody}>
        <div className={w.linkRowHead}>
          <div className={w.linkRowTitleWrap}>
            <LinkIconBadge />
            <div className={w.linkRowTitleGroup}>
              <p
                className={classNames(
                  'cnBodyMTight',
                  url && !title ? w.linkRowUrl : w.linkRowTitle,
                  error && (url && !title ? w.linkRowUrlError : w.linkRowTitleError),
                )}
              >
                {displayText}
              </p>
              {error ? (
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-recommend-tag.svg`}
                  color={ICON_COLOR_ERROR}
                  className={w.linkRowErrorHint}
                />
              ) : null}
            </div>
          </div>
          {trailing}
        </div>
        {description ? <p className={classNames('cnBodyS', w.linkRowDesc)}>{description}</p> : null}
      </div>
    </div>
  );
}

function PillActionButton({
  icon,
  label,
  disabled,
  onClick,
}: {
  icon: string;
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button type="button" className={w.pillBtn} disabled={disabled} onClick={onClick}>
      <HojoRemoteSvgIcon
        url={`${ICON_BASE}/${icon}.svg`}
        color={disabled ? DISABLED_TEXT_COLOR : ICON_COLOR}
        className={w.pillBtnIcon}
      />
      <span className={classNames('cnBodyS', w.pillBtnLabel, disabled && o.pillBtnLabelDisabled)}>{label}</span>
    </button>
  );
}

function ReferencesEmptySection({ isUpdating }: { isUpdating?: boolean }) {
  const { t } = useTranslation('document-edit-widgets');
  const actionIconColor = isUpdating ? DISABLED_TEXT_COLOR : ICON_COLOR;

  return (
    <section className={w.referencesSection}>
      <div className={w.referencesHeading}>
        <p className={classNames('cnHeadlineXsStrong', w.referencesTitle)}>{t('referencesTitle')}</p>
        <p className={classNames('cnBodyS', w.referencesHint, isUpdating && o.secondaryText)}>{t('referencesHint')}</p>
      </div>
      <div className={w.emptyRefRow}>
        <p className={classNames('cnBodyMTight', w.emptyRefText, isUpdating && o.secondaryText)}>{t('noDocRef')}</p>
        <button type="button" className={w.inlineAction} disabled={isUpdating}>
          <HojoRemoteSvgIcon
            url={`${ICON_BASE}/system-schedule-add-attachment.svg`}
            color={actionIconColor}
            className={w.inlineActionIcon}
          />
          <span className={classNames('cnBodyS', w.inlineActionLabel, isUpdating && o.inlineActionLabelDisabled)}>
            {t('uploadNow')}
          </span>
        </button>
      </div>
      <div className={w.emptyRefRow}>
        <p className={classNames('cnBodyMTight', w.emptyRefText, isUpdating && o.secondaryText)}>{t('noLinkRef')}</p>
        <button type="button" className={w.inlineAction} disabled={isUpdating}>
          <HojoRemoteSvgIcon url={`${ICON_BASE}/system-link.svg`} color={actionIconColor} className={w.inlineActionIcon} />
          <span className={classNames('cnBodyS', w.inlineActionLabel, isUpdating && o.inlineActionLabelDisabled)}>
            {t('addLink')}
          </span>
        </button>
      </div>
    </section>
  );
}

function ReferencesFilledSection({ isUpdating }: { isUpdating?: boolean }) {
  const { t } = useTranslation('document-edit-widgets');
  const actionIconColor = isUpdating ? DISABLED_TEXT_COLOR : ICON_COLOR;
  const [docs, setDocs] = useState<TRefDoc[]>(INITIAL_REF_DOCS);
  const [links, setLinks] = useState<TRefLink[]>(INITIAL_REF_LINKS);

  const markDocDone = useCallback((docId: string) => {
    setDocs((prev) =>
      prev.map((doc) => (doc.id === docId && doc.status === 'uploading' ? { ...doc, status: 'done' } : doc)),
    );
  }, []);

  const markLinkDone = useCallback((linkId: string) => {
    setLinks((prev) =>
      prev.map((link) => (link.id === linkId && link.status === 'uploading' ? { ...link, status: 'done' } : link)),
    );
  }, []);

  const handleUploadDoc = useCallback(() => {
    if (isUpdating) return;

    const uploadId = `doc-upload-${Date.now()}`;
    const uploadingDoc: TRefDoc = {
      id: uploadId,
      icon: DOC_FILE_ICONS.word,
      nameKey: 'fileDocName',
      status: 'uploading',
    };

    setDocs((prev) => {
      const errorIndex = prev.findIndex((doc) => doc.status === 'error');
      if (errorIndex === -1) return [...prev, uploadingDoc];
      return [...prev.slice(0, errorIndex), uploadingDoc, ...prev.slice(errorIndex)];
    });
  }, [isUpdating]);

  const handleAddLink = useCallback(() => {
    if (isUpdating) return;

    const linkId = `link-add-${Date.now()}`;
    const uploadingLink: TRefLink = {
      id: linkId,
      urlKey: 'linkUrlSample',
      status: 'uploading',
    };

    setLinks((prev) => {
      const errorIndex = prev.findIndex((link) => link.status === 'error');
      if (errorIndex === -1) return [...prev, uploadingLink];
      return [...prev.slice(0, errorIndex), uploadingLink, ...prev.slice(errorIndex)];
    });
  }, [isUpdating]);

  return (
    <section className={w.referencesSection}>
      <div className={w.referencesHeading}>
        <p className={classNames('cnHeadlineXsStrong', w.referencesTitle)}>{t('referencesTitle')}</p>
        <p className={classNames('cnBodyS', w.referencesHint)}>{t('referencesHint')}</p>
      </div>
      <div className={w.filledRefsBody}>
        <div className={w.filledRefsDocs}>
          {docs.map((doc) => (
            <DocRow
              key={doc.id}
              icon={doc.icon}
              name={t(doc.nameKey)}
              progress={doc.status === 'uploading'}
              error={doc.status === 'error'}
              iconColor={actionIconColor}
              onProgressComplete={
                doc.status === 'uploading' ? () => markDocDone(doc.id) : undefined
              }
              trailing={
                doc.status === 'error' ? (
                  <div className={w.errorActions}>
                    <IconActionButton icon="system-feedback-outline" label={t('retryAria')} disabled={isUpdating} />
                    <IconActionButton icon="system-delete-outline" label={t('deleteAria')} disabled={isUpdating} />
                  </div>
                ) : (
                  <IconActionButton icon="system-delete-outline" label={t('deleteAria')} disabled={isUpdating} />
                )
              }
            />
          ))}
          <PillActionButton
            icon="system-schedule-add-attachment"
            label={t('uploadNow')}
            disabled={isUpdating}
            onClick={handleUploadDoc}
          />
        </div>
        <div className={w.filledRefsLinks}>
          {links.map((link) => (
            <LinkRow
              key={link.id}
              title={link.titleKey ? t(link.titleKey) : undefined}
              description={link.descriptionKey ? t(link.descriptionKey) : undefined}
              url={!link.titleKey && link.urlKey ? t(link.urlKey) : undefined}
              progress={link.status === 'uploading'}
              error={link.status === 'error'}
              onProgressComplete={
                link.status === 'uploading' ? () => markLinkDone(link.id) : undefined
              }
              trailing={
                link.status === 'error' ? (
                  <div className={w.errorActions}>
                    <IconActionButton icon="system-feedback-outline" label={t('retryAria')} disabled={isUpdating} />
                    <IconActionButton icon="system-delete-outline" label={t('deleteAria')} disabled={isUpdating} />
                  </div>
                ) : (
                  <IconActionButton icon="system-delete-outline" label={t('deleteAria')} disabled={isUpdating} />
                )
              }
            />
          ))}
          <PillActionButton
            icon="system-link"
            label={t('addLink')}
            disabled={isUpdating}
            onClick={handleAddLink}
          />
        </div>
      </div>
    </section>
  );
}

function ToastStack() {
  const { t } = useTranslation('document-edit-overview');

  return (
    <div className={o.toastStack} aria-hidden>
      <div className={o.toast}>
        <p className={classNames('cnBodyL', o.toastText)}>{t('toastCopySuccess')}</p>
      </div>
      <div className={o.toast}>
        <p className={classNames('cnBodyL', o.toastText)}>
          {t('toastExportFailedPrefix')}
          <span className={o.toastRetryUnderline}>{t('toastExportFailedRetry')}</span>
        </p>
      </div>
      <div className={o.toast}>
        <p className={classNames('cnBodyL', o.toastText)}>{t('toastExporting')}</p>
      </div>
    </div>
  );
}

function UpdatingToast() {
  const { t } = useTranslation('document-edit-overview');

  return (
    <div className={s.toastStack} role="status" aria-live="polite">
      <div className={s.toast}>
        <p className={classNames('cnBodyL', s.toastText)}>{t('toastUpdatingArticle')}</p>
      </div>
    </div>
  );
}

function OverviewEditPanel({ isUpdating }: { isUpdating?: boolean }) {
  const { t } = useTranslation('document-edit-widgets');
  const [activeTab, setActiveTab] = useState<TEditTab>('overview');
  const handleTabClick = useCallback(
    (tab: TEditTab) => {
      if (isUpdating && tab !== 'overview') return;
      setActiveTab(tab);
    },
    [isUpdating],
  );
  const syncIconColor = isUpdating ? DISABLED_TEXT_COLOR : ICON_COLOR;
  const summaryFields = isUpdating
    ? UPDATING_OVERVIEW_FIELDS.map(({ labelKey, placeholderKey, tall, showChevron }) => (
        <OverviewFieldBlock
          key={labelKey}
          label={t(labelKey)}
          placeholder={t(placeholderKey)}
          tall={tall}
          showChevron={showChevron}
        />
      ))
    : OVERVIEW_FIELDS.map(({ labelKey, contentKey, tall }) => (
        <OverviewFieldBlock key={labelKey} label={t(labelKey)} content={t(contentKey)} tall={tall} />
      ));

  return (
    <aside className={classNames(s.editPanel, o.editPanelFlow)} aria-label={t('panelTitle')}>
      <header className={s.panelHeader}>
        <h1 className={classNames('cnHeadlineSStrong', s.panelTitle)}>{t('panelTitle')}</h1>
        <nav className={s.tabRow} aria-label={t('tabNavAria')}>
          {TAB_ITEMS.map((tab, index) => {
            const isTabDisabled = isUpdating && tab.id !== 'overview';

            return (
            <React.Fragment key={tab.id}>
              {index > 0 ? <span className={s.tabDivider} aria-hidden /> : null}
              <button
                type="button"
                className={classNames(
                  activeTab === tab.id ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                  s.tabBtn,
                  activeTab === tab.id
                    ? s.tabBtnActive
                    : isUpdating
                      ? o.disabledText
                      : s.tabBtnInactive,
                )}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                disabled={isTabDisabled}
                onClick={() => handleTabClick(tab.id)}
              >
                {t(tab.labelKey)}
              </button>
            </React.Fragment>
            );
          })}
        </nav>
        <div className={s.headerDivider} aria-hidden />
      </header>

      {activeTab === 'overview' ? (
        <div className={classNames(w.panelCard, o.overviewPanelCard)}>
          <section className={w.summarySection}>
            <div className={w.summaryHead}>
              <p className={classNames('cnHeadlineMsStrong', w.summaryTitle)}>{t('summaryTitle')}</p>
              <button type="button" className={classNames(w.syncToBodyBtn, isUpdating && o.syncToBodyBtnDisabled)} disabled={isUpdating}>
                <span className={classNames('cnBodyS', isUpdating && o.syncToBodyLabelDisabled)}>{t('syncToBody')}</span>
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-loop.svg`}
                  color={syncIconColor}
                  className={w.syncIcon}
                />
              </button>
            </div>
            {summaryFields}
          </section>
          <ReferencesEmptySection isUpdating={isUpdating} />
          {!isUpdating ? <ReferencesFilledSection /> : null}
        </div>
      ) : null}
    </aside>
  );
}

export function DocumentEditOverviewPage({ isUpdating }: { isUpdating?: boolean } = {}) {
  const { t: tc } = useTranslation('document-edit-chapters');
  const { t: tw } = useTranslation('document-edit-widgets');
  const historyIconColor = isUpdating ? DISABLED_TEXT_COLOR : ICON_COLOR;

  return (
    <div
      className={classNames(s.pageRoot, o.pageRoot, isUpdating && o.pageRootUpdating)}
      data-theme="light"
    >
      {isUpdating ? <UpdatingToast /> : <ToastStack />}
      <IconRail />
      <article className={s.documentCard}>
        <header className={s.docToolbar}>
          <div className={s.docToolbarLeft}>
            <button type="button" className={s.backBtn}>
              <HojoRemoteSvgIcon
                url={`${ICON_BASE}/system-nav-back.svg`}
                color="var(--icon-primary)"
                className={s.toolbarIcon}
              />
              <span className="cnHeadlineXsStrong">{tc('back')}</span>
            </button>
            <span className={s.toolbarDivider} aria-hidden />
            <div className={s.historyGroup}>
              <HojoRemoteSvgIcon
                url={`${ICON_BASE}/system-undo-send.svg`}
                color={historyIconColor}
                className={s.toolbarIcon}
              />
              <span className={s.redoIconWrap}>
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-undo-send.svg`}
                  color={historyIconColor}
                  className={classNames(s.toolbarIcon, s.redoIcon)}
                />
              </span>
              <span className={classNames('cnBodyS', s.updatedAt, isUpdating && o.secondaryText)}>
                {tc('lastUpdated')}
              </span>
            </div>
          </div>
          <div className={s.docToolbarRight}>
            {isUpdating ? (
              <>
                <DocToolbarOutlineButton icon="system-edit" label={tc('manualEdit')} />
                <DocToolbarOutlineButton icon="system-download-alt" label={tc('download')} />
                <DocToolbarOutlineButton icon="system-share" label={tc('share')} />
              </>
            ) : (
              <>
                <OutlineButton icon="system-edit" label={tc('manualEdit')} />
                <OutlineButton icon="system-download-alt" label={tc('download')} />
                <OutlineButton icon="system-share" label={tc('share')} />
              </>
            )}
          </div>
        </header>

        <div className={classNames(s.docBody, isUpdating && o.docBodyDimmed)}>
          <h1 className={classNames('cnHeadlineSStrong', s.docTitle)}>{tc('docTitle')}</h1>
          <div className={s.docContent}>
            <p className={classNames('cnBodyL', s.docIntro)}>{tc('docIntro')}</p>

            <section className={s.docSection}>
              <h2 className={classNames('cnHeadlineCustom', s.sectionTitle)}>{tc('section1Title')}</h2>
              <p className={classNames('cnBodyL', s.sectionBody)}>{tc('section1Body')}</p>
            </section>

            <DrivingFactorsBlock title={tc('drivingFactorsTitle')} factorKeys={DRIVING_FACTOR_KEYS} t={tc}>
              <div className={o.chartFrame}>
                <img src={CHART_IMAGE} alt="" className={o.chartImg} decoding="async" />
              </div>
              <div className={o.chartActionsEnum}>
                {isUpdating ? (
                  <div className={o.chartActionsGroup}>
                    <ChartOutlineButton icon="system-edit-outline" label={tw('aiAdjust')} disabled dimmedWithBody />
                    <ChartOutlineButton icon="system-download-alt" label={tw('download')} disabled dimmedWithBody />
                  </div>
                ) : (
                  <>
                    <div className={o.chartActionsGroup}>
                      <ChartOutlineButton icon="system-edit-outline" label={tw('aiAdjust')} />
                      <ChartOutlineButton icon="system-download-alt" label={tw('download')} />
                    </div>
                    <div className={o.chartActionsGroup}>
                      <ChartOutlineButton icon="system-edit-outline" label={tw('aiAdjust')} disabled />
                      <ChartOutlineButton icon="system-download-alt" label={tw('download')} disabled />
                    </div>
                  </>
                )}
              </div>
            </DrivingFactorsBlock>

            <DrivingFactorsBlock
              title={tc('drivingFactorsTitle')}
              factorKeys={DRIVING_FACTOR_KEYS}
              t={tc}
              className={o.drivingBlockWithTable}
            >
              {isUpdating ? (
                <button type="button" className={classNames(s.chartBtn, 'cnHeadlineMs')}>
                  {tc('chartGenerateCta')}
                </button>
              ) : (
                <EditableTableGuide t={tc} aiAdjustLabel={tw('aiAdjust')} downloadLabel={tw('download')} />
              )}
            </DrivingFactorsBlock>

            <p className={classNames('cnBodyMTight', s.dataSource, isUpdating && o.secondaryText)}>{tc('dataSource')}</p>
          </div>
        </div>
      </article>

      <OverviewEditPanel isUpdating={isUpdating} />
    </div>
  );
}

export default DocumentEditOverviewPage;

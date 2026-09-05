import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { PaIconLink } from '@/components/ui/pa-icons';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_BASE = '/assets/pa/icon/system';
const ICON_COLOR = 'var(--icon-primary)';
const ICON_COLOR_ERROR = 'var(--text-error-default)';

/** Figma 8158:3214 — md/pdf 用 system-file，word 用 system-file-word */
const DOC_FILE_ICONS = {
  md: 'system-file',
  word: 'system-file-word',
  pdf: 'system-file',
} as const;

type TEditTab = 'chapters' | 'overview' | 'ai';

const TAB_ITEMS: { id: TEditTab; labelKey: 'tabChapters' | 'tabOverview' | 'tabAi' }[] = [
  { id: 'chapters', labelKey: 'tabChapters' },
  { id: 'overview', labelKey: 'tabOverview' },
  { id: 'ai', labelKey: 'tabAi' },
];

const OVERVIEW_FIELDS = [
  { labelKey: 'fieldOverview', contentKey: 'fieldOverviewContent', tall: true },
  { labelKey: 'fieldAudience', contentKey: 'fieldAudienceContent', tall: false },
  { labelKey: 'fieldGoal', contentKey: 'fieldGoalContent', tall: true },
  { labelKey: 'fieldLength', contentKey: 'fieldLengthContent', tall: false },
  { labelKey: 'fieldTone', contentKey: 'fieldToneContent', tall: false },
  { labelKey: 'fieldLanguage', contentKey: 'fieldLanguageContent', tall: false },
] as const;

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'document-edit-widgets' }),
  };
}

function PanelShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={classNames(s.panelShell, className)}>{children}</div>;
}

function PanelHeader({ activeTab = 'overview' }: { activeTab?: TEditTab }) {
  const { t } = useTranslation('document-edit-widgets');

  return (
    <header className={s.panelHeader}>
      <h1 className={classNames('cnHeadlineSStrong', s.panelTitle)}>{t('panelTitle')}</h1>
      <nav className={s.tabRow} aria-label={t('tabNavAria')}>
        {TAB_ITEMS.map((tab, index) => (
          <React.Fragment key={tab.id}>
            {index > 0 ? <span className={s.tabDivider} aria-hidden /> : null}
            <span
              className={classNames(
                activeTab === tab.id ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                activeTab === tab.id ? s.tabActive : s.tabInactive,
              )}
            >
              {t(tab.labelKey)}
            </span>
          </React.Fragment>
        ))}
      </nav>
      <div className={s.headerDivider} aria-hidden />
    </header>
  );
}

function FieldBlock({
  label,
  content,
  tall,
}: {
  label: string;
  content: string;
  tall?: boolean;
}) {
  return (
    <div className={s.fieldGroup}>
      <p className={classNames('cnHeadlineXsStrong', s.fieldLabel)}>{label}</p>
      <div className={classNames(s.fieldBox, tall ? s.fieldBoxTall : s.fieldBoxShort)}>
        <p className={classNames('cnBodyM', s.fieldContent)}>{content}</p>
      </div>
    </div>
  );
}

function ReferencesEmptySection() {
  const { t } = useTranslation('document-edit-widgets');

  return (
    <section className={s.referencesSection}>
      <div className={s.referencesHeading}>
        <p className={classNames('cnHeadlineXsStrong', s.referencesTitle)}>{t('referencesTitle')}</p>
        <p className={classNames('cnBodyS', s.referencesHint)}>{t('referencesHint')}</p>
      </div>
      <div className={s.emptyRefRow}>
        <p className={classNames('cnBodyMTight', s.emptyRefText)}>{t('noDocRef')}</p>
        <button type="button" className={s.inlineAction}>
          <HojoRemoteSvgIcon
            url={`${ICON_BASE}/system-schedule-add-attachment.svg`}
            color={ICON_COLOR}
            className={s.inlineActionIcon}
          />
          <span className={classNames('cnBodyS', s.inlineActionLabel)}>{t('uploadNow')}</span>
        </button>
      </div>
      <div className={s.emptyRefRow}>
        <p className={classNames('cnBodyMTight', s.emptyRefText)}>{t('noLinkRef')}</p>
        <button type="button" className={s.inlineAction}>
          <HojoRemoteSvgIcon
            url={`${ICON_BASE}/system-link.svg`}
            color={ICON_COLOR}
            className={s.inlineActionIcon}
          />
          <span className={classNames('cnBodyS', s.inlineActionLabel)}>{t('addLink')}</span>
        </button>
      </div>
    </section>
  );
}

function LinkIconBadge({ className }: { className?: string }) {
  return (
    <span className={classNames(s.linkIconBadge, className)} aria-hidden>
      <span className={s.linkIconBadgeInner}>
        <PaIconLink
          size={12}
          className={s.linkIconBadgeGlyph}
          style={{ color: 'var(--icon-inverse)' }}
        />
      </span>
    </span>
  );
}

function DocRow({
  icon,
  name,
  error,
  trailing,
  progress,
}: {
  icon: string;
  name: string;
  error?: boolean;
  trailing?: React.ReactNode;
  progress?: boolean;
}) {
  return (
    <div className={classNames(s.docRow, progress && s.docRowProgress)}>
      {progress ? <span className={s.docRowProgressBar} aria-hidden /> : null}
      <div className={s.docRowMain}>
        <HojoRemoteSvgIcon
          url={`${ICON_BASE}/${icon}.svg`}
          color={ICON_COLOR}
          className={s.docRowIcon}
        />
        <p className={classNames('cnBodyMTight', s.docRowName, error && s.docRowNameError)}>{name}</p>
        {error ? (
          <HojoRemoteSvgIcon
            url={`${ICON_BASE}/system-recommend-tag.svg`}
            color={ICON_COLOR_ERROR}
            className={s.docRowErrorHint}
          />
        ) : null}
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
}: {
  title?: string;
  description?: string;
  url?: string;
  error?: boolean;
  progress?: boolean;
  trailing?: React.ReactNode;
}) {
  const displayText = title ?? url ?? '';

  return (
    <div className={classNames(s.linkRow, progress && s.linkRowProgress)}>
      {progress ? <span className={s.linkRowProgressBar} aria-hidden /> : null}
      <div className={s.linkRowBody}>
        <div className={s.linkRowHead}>
          <div className={s.linkRowTitleWrap}>
            <LinkIconBadge />
            <p
              className={classNames(
                'cnBodyMTight',
                url && !title ? s.linkRowUrl : s.linkRowTitle,
                error && (url && !title ? s.linkRowUrlError : s.linkRowTitleError),
              )}
            >
              {displayText}
            </p>
            {error ? (
              <HojoRemoteSvgIcon
                url={`${ICON_BASE}/system-recommend-tag.svg`}
                color={ICON_COLOR_ERROR}
                className={s.linkRowErrorHint}
              />
            ) : null}
          </div>
          {trailing}
        </div>
        {description ? <p className={classNames('cnBodyS', s.linkRowDesc)}>{description}</p> : null}
      </div>
    </div>
  );
}

function IconActionButton({ icon, label }: { icon: string; label: string }) {
  return (
    <button type="button" className={s.iconOnlyBtn} aria-label={label}>
      <HojoRemoteSvgIcon url={`${ICON_BASE}/${icon}.svg`} className={s.iconOnlyBtnGlyph} />
    </button>
  );
}

function OutlineActionButton({
  icon,
  label,
  disabled,
}: {
  icon: string;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button type="button" className={classNames(s.outlineBtn, disabled && s.outlineBtnDisabled)} disabled={disabled}>
      <HojoRemoteSvgIcon url={`${ICON_BASE}/${icon}.svg`} className={s.outlineBtnIcon} />
      <span className={classNames('cnBodyS', s.outlineBtnLabel)}>{label}</span>
    </button>
  );
}

function PillActionButton({ icon, label }: { icon: string; label: string }) {
  return (
    <button type="button" className={s.pillBtn}>
      <HojoRemoteSvgIcon
        url={`${ICON_BASE}/${icon}.svg`}
        color={ICON_COLOR}
        className={s.pillBtnIcon}
      />
      <span className={classNames('cnBodyS', s.pillBtnLabel)}>{label}</span>
    </button>
  );
}

export default function DocumentEditWidgetsPage() {
  const { t } = useTranslation('document-edit-widgets');

  return (
    <div className={s.pageRoot} data-theme="light">
      <PanelShell className={s.blockOverview}>
        <PanelHeader activeTab="overview" />
        <div className={s.panelCard}>
          <section className={s.summarySection}>
            <div className={s.summaryHead}>
              <p className={classNames('cnHeadlineMsStrong', s.summaryTitle)}>{t('summaryTitle')}</p>
              <button type="button" className={s.syncToBodyBtn}>
                <span className="cnBodyS">{t('syncToBody')}</span>
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-loop.svg`}
                  color={ICON_COLOR}
                  className={s.syncIcon}
                />
              </button>
            </div>
            {OVERVIEW_FIELDS.map(({ labelKey, contentKey, tall }) => (
              <FieldBlock
                key={labelKey}
                label={t(labelKey)}
                content={t(contentKey)}
                tall={tall}
              />
            ))}
          </section>
          <ReferencesEmptySection />
        </div>
      </PanelShell>

      <p className={classNames('cnHeadlineXsStrong', s.specLabel, s.specWordCountLabel)}>{t('wordCountSpecLabel')}</p>
      <PanelShell className={s.blockWordCount}>
        <div className={s.panelCardCompact}>
          <div className={s.fieldGroup}>
            <p className={classNames('cnHeadlineXsStrong', s.fieldLabel)}>{t('fieldWordCount')}</p>
            <div className={s.wordCountRow}>
              <button type="button" className={classNames(s.wordCountBtn, s.wordCountBtnActive, 'cnBodyM')}>
                {t('fewerWords')}
              </button>
              <button type="button" className={classNames(s.wordCountBtn, 'cnBodyM')}>
                {t('moreWords')}
              </button>
            </div>
          </div>
        </div>
      </PanelShell>

      <PanelShell className={s.blockRefsFilled}>
        <div className={s.panelCard}>
          <section className={s.referencesSection}>
            <div className={s.referencesHeading}>
              <p className={classNames('cnHeadlineXsStrong', s.referencesTitle)}>{t('referencesTitle')}</p>
              <p className={classNames('cnBodyS', s.referencesHint)}>{t('referencesHint')}</p>
            </div>
            <div className={s.filledRefsBody}>
              <div className={s.filledRefsDocs}>
              <DocRow icon={DOC_FILE_ICONS.md} name={t('fileMdName')} trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />} />
              <DocRow icon={DOC_FILE_ICONS.word} name={t('fileDocName')} trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />} />
              <DocRow icon={DOC_FILE_ICONS.pdf} name={t('filePdfName')} trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />} />
              <PillActionButton icon="system-schedule-add-attachment" label={t('uploadNow')} />
            </div>
            <div className={s.filledRefsLinks}>
              <LinkRow
                title={t('linkTitleSample')}
                description={t('linkDescSample')}
                trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />}
              />
              <LinkRow
                title={t('linkTitleSample')}
                description={t('linkDescSample')}
                trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />}
              />
              <PillActionButton icon="system-link" label={t('addLink')} />
            </div>
            </div>
          </section>
        </div>
      </PanelShell>

      <section className={s.blockUploadStates} aria-label={t('docUploadStatesTitle')}>
        <div className={s.uploadStatesCard}>
          <div className={s.stateGroup}>
            <p className={classNames('cnHeadlineXsStrong', s.uploadStatesHeading)}>{t('docUploadStatesTitle')}</p>
            <p className={classNames('cnBodyS', s.stateLabel)}>{t('uploadSuccess')}</p>
            <DocRow
              icon={DOC_FILE_ICONS.md}
              name={t('fileMdLongName')}
              trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />}
            />
            <p className={classNames('cnBodyS', s.stateLabel)}>{t('uploading')}</p>
            <DocRow
              icon={DOC_FILE_ICONS.word}
              name={t('fileDocName')}
              progress
              trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />}
            />
            <p className={classNames('cnBodyS', s.stateLabel)}>{t('uploadFailed')}</p>
            <DocRow
              icon={DOC_FILE_ICONS.pdf}
              name={t('filePdfFailedName')}
              error
              trailing={
                <div className={s.errorActions}>
                  <IconActionButton icon="system-feedback-outline" label={t('retryAria')} />
                  <IconActionButton icon="system-delete-outline" label={t('deleteAria')} />
                </div>
              }
            />
          </div>
          <div className={s.stateGroup}>
            <p className={classNames('cnHeadlineXsStrong', s.linkStatesHeading)}>{t('linkStatesTitle')}</p>
            <p className={classNames('cnBodyS', s.stateLabel)}>{t('linkAddSuccess')}</p>
            <LinkRow
              title={t('linkTitleSample')}
              description={t('linkDescSample')}
              trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />}
            />
            <p className={classNames('cnBodyS', s.stateLabel)}>{t('linkParsing')}</p>
            <LinkRow
              url={t('linkUrlSample')}
              progress
              trailing={<IconActionButton icon="system-delete-outline" label={t('deleteAria')} />}
            />
            <p className={classNames('cnBodyS', s.stateLabel)}>{t('linkParseFailed')}</p>
            <LinkRow
              url={t('linkUrlSample')}
              error
              trailing={
                <div className={s.errorActions}>
                  <IconActionButton icon="system-feedback-outline" label={t('retryAria')} />
                  <IconActionButton icon="system-delete-outline" label={t('deleteAria')} />
                </div>
              }
            />
          </div>
        </div>
      </section>

      <section
        className={s.buttonsSpecSection}
        aria-label={`${t('buttonsDefaultLabel')} / ${t('buttonsDisabledLabel')}`}
      >
        <div className={s.buttonsSpecGroup}>
          <p className={classNames('cnHeadlineXsStrong', s.buttonsSpecLabel)}>{t('buttonsDefaultLabel')}</p>
          <div className={s.buttonsSpecRow}>
            <OutlineActionButton icon="system-edit-outline" label={t('aiAdjust')} />
            <OutlineActionButton icon="system-download-alt" label={t('download')} />
          </div>
        </div>
        <div className={s.buttonsSpecGroup}>
          <p className={classNames('cnHeadlineXsStrong', s.buttonsSpecLabel)}>{t('buttonsDisabledLabel')}</p>
          <div className={s.buttonsSpecRow}>
            <OutlineActionButton icon="system-edit-outline" label={t('aiAdjust')} disabled />
            <OutlineActionButton icon="system-download-alt" label={t('download')} disabled />
          </div>
        </div>
      </section>
    </div>
  );
}

import React, { useCallback, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_BASE = '/assets/pa/icon/system';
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

const DRIVING_FACTOR_KEYS = ['factor1', 'factor2', 'factor3', 'factor4'] as const;

const CHAPTER_FIELD_KEYS = [
  { labelKey: 'fieldSummary', contentKey: 'fieldSummaryContent', tall: false },
  { labelKey: 'fieldKeyContent', contentKey: 'fieldKeyContentBody', tall: true },
  { labelKey: 'fieldViewpoint', contentKey: 'fieldViewpointContent', tall: false },
  { labelKey: 'fieldPeople', contentKey: 'fieldPeopleContent', tall: false },
  { labelKey: 'fieldThings', contentKey: 'fieldThingsContent', tall: false },
  { labelKey: 'fieldCases', contentKey: 'fieldCasesContent', tall: false },
  { labelKey: 'fieldData', contentKey: 'fieldDataContent', tall: false },
] as const;

type TEditTab = 'chapters' | 'overview' | 'ai';

const TAB_ITEMS: { id: TEditTab; labelKey: 'tabChapters' | 'tabOverview' | 'tabAi' }[] = [
  { id: 'chapters', labelKey: 'tabChapters' },
  { id: 'overview', labelKey: 'tabOverview' },
  { id: 'ai', labelKey: 'tabAi' },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitleCopy', { ns: 'document-edit-chapters' }),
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

function OutlineButton({
  icon,
  label,
  className,
}: {
  icon: string;
  label: string;
  className?: string;
}) {
  return (
    <button type="button" className={classNames(s.outlineBtn, className)} aria-label={label}>
      <HojoRemoteSvgIcon url={`${ICON_BASE}/${icon}.svg`} className={s.outlineBtnIcon} />
      <span className={classNames('cnBodyS', s.outlineBtnLabel)}>{label}</span>
    </button>
  );
}

function DrivingFactorsBlock({
  title,
  showChartBtn,
  factorKeys,
  t,
}: {
  title: string;
  showChartBtn: boolean;
  factorKeys: readonly string[];
  t: (key: string) => string;
}) {
  return (
    <section className={s.drivingBlock}>
      <div className={s.drivingTextBlock}>
        <h3 className={classNames('cnHeadlineMsStrong', s.drivingTitle)}>{title}</h3>
        <ul className={classNames('cnBodyL', s.drivingList)}>
          {factorKeys.map((key) => (
            <li key={key}>{t(key)}</li>
          ))}
        </ul>
      </div>
      {showChartBtn ? (
        <button type="button" className={classNames(s.chartBtn, 'cnHeadlineMs')}>
          {t('chartGenerateCta')}
        </button>
      ) : null}
    </section>
  );
}

function ChapterOneDocumentSection({
  t,
  isUpdating,
}: {
  t: (key: string) => string;
  isUpdating?: boolean;
}) {
  const textShimmerClass = isUpdating ? s.updatingTextShimmer : undefined;

  const docSection = (
    <section className={s.docSection}>
      <h2 className={classNames('cnHeadlineCustom', s.sectionTitle, textShimmerClass)}>{t('section1Title')}</h2>
      <p className={classNames('cnBodyL', s.sectionBody, textShimmerClass)}>{t('section1Body')}</p>
    </section>
  );

  const drivingBlock = (
    <section className={s.drivingBlock}>
      <div className={s.drivingTextBlock}>
        <h3 className={classNames('cnHeadlineMsStrong', s.drivingTitle, textShimmerClass)}>
          {t('drivingFactorsTitle')}
        </h3>
        <ul className={classNames('cnBodyL', s.drivingList)}>
          {DRIVING_FACTOR_KEYS.map((key) => (
            <li key={key} className={textShimmerClass}>
              {t(key)}
            </li>
          ))}
        </ul>
      </div>
      {!isUpdating ? (
        <button type="button" className={classNames(s.chartBtn, 'cnHeadlineMs')}>
          {t('chartGenerateCta')}
        </button>
      ) : null}
    </section>
  );

  if (!isUpdating) {
    return (
      <>
        {docSection}
        {drivingBlock}
      </>
    );
  }

  return (
    <div className={s.updatingZone} aria-busy="true" aria-label={t('chapter1UpdatingAria')}>
      {docSection}
      {drivingBlock}
    </div>
  );
}

function ChapterField({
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
      <div className={classNames(s.fieldBox, tall && s.fieldBoxTall)}>
        <p className={classNames('cnBodyM', s.fieldContent)}>{content}</p>
      </div>
    </div>
  );
}

function BodyChangeSyncSection({ t }: { t: (key: string) => string }) {
  const disabledColor = '#cacac9';

  return (
    <div className={s.bodyChangeSyncList}>
      <button type="button" className={s.bodyChangeSyncBar}>
        <span className={s.bodyChangeSyncMain}>
          <HojoRemoteSvgIcon
            url={`${ICON_BASE}/system-recommend-tag.svg`}
            color="var(--text-primary)"
            className={s.bodyChangeSyncTagIcon}
          />
          <span className={classNames('cnBodyS', s.bodyChangeSyncLabel)}>{t('bodyChangeSyncHint')}</span>
        </span>
        <HojoRemoteSvgIcon
          url={`${ICON_BASE}/system-loop.svg`}
          color="var(--text-primary)"
          className={s.bodyChangeSyncLoopIcon}
        />
      </button>
      <div className={classNames(s.bodyChangeSyncBar, s.bodyChangeSyncBarDisabled)} aria-hidden>
        <span className={s.bodyChangeSyncMain}>
          <HojoRemoteSvgIcon
            url={`${ICON_BASE}/system-recommend-tag.svg`}
            color={disabledColor}
            className={s.bodyChangeSyncTagIcon}
          />
          <span className={classNames('cnBodyS', s.bodyChangeSyncLabel)}>{t('bodyChangeSyncHint')}</span>
        </span>
        <HojoRemoteSvgIcon
          url={`${ICON_BASE}/system-loop.svg`}
          color={disabledColor}
          className={s.bodyChangeSyncLoopIcon}
        />
      </div>
    </div>
  );
}

function SmartEditPanel({ isUpdating }: { isUpdating?: boolean }) {
  const { t } = useTranslation('document-edit-chapters');
  const [activeTab, setActiveTab] = useState<TEditTab>('chapters');
  const [chapter1Open, setChapter1Open] = useState(false);
  const [chapter2Open, setChapter2Open] = useState(true);
  const chevronColor = isUpdating ? 'var(--text-primary-disabled)' : 'var(--text-secondary)';
  const syncIconColor = isUpdating ? 'var(--text-primary-disabled)' : 'var(--icon-primary)';

  const toggleChapter1 = useCallback(() => setChapter1Open((v) => !v), []);
  const toggleChapter2 = useCallback(() => setChapter2Open((v) => !v), []);

  return (
    <aside className={s.editPanel} aria-label={t('panelTitle')}>
      <header className={s.panelHeader}>
        <h1 className={classNames('cnHeadlineSStrong', s.panelTitle)}>{t('panelTitle')}</h1>
        <nav className={s.tabRow} aria-label={t('tabNavAria')}>
          {TAB_ITEMS.map((tab, index) => {
            const isTabDisabled = isUpdating && tab.id !== 'chapters';

            return (
            <React.Fragment key={tab.id}>
              {index > 0 ? <span className={s.tabDivider} aria-hidden /> : null}
              <button
                type="button"
                className={classNames(
                  activeTab === tab.id ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                  s.tabBtn,
                  activeTab === tab.id ? s.tabBtnActive : s.tabBtnInactive,
                )}
                aria-current={activeTab === tab.id ? 'page' : undefined}
                disabled={isTabDisabled}
                onClick={() => setActiveTab(tab.id)}
              >
                {t(tab.labelKey)}
              </button>
            </React.Fragment>
            );
          })}
        </nav>
        <BodyChangeSyncSection t={t} />
        <div className={s.headerDivider} aria-hidden />
      </header>

      <div className={s.chapterList}>
        <section className={s.chapterCard}>
          <div className={s.chapterCardHead}>
            <h2 className={classNames('cnHeadlineMsStrong', s.chapterTitle)}>{t('chapter1Title')}</h2>
            <button type="button" className={s.chapterToggle} onClick={toggleChapter1}>
              <span className="cnBodyS">{chapter1Open ? t('collapse') : t('expand')}</span>
              <HojoRemoteSvgIcon
                url={`${ICON_BASE}/${chapter1Open ? 'system-chevron-top' : 'system-chevron-down'}.svg`}
                color={chevronColor}
                className={s.chapterChevron}
              />
            </button>
          </div>
        </section>

        <section className={classNames(s.chapterCard, chapter2Open && s.chapterCardExpanded)}>
          <div className={s.chapterCardHead}>
            <h2 className={classNames('cnHeadlineMsStrong', s.chapterTitle)}>{t('chapter2Title')}</h2>
            <div className={s.chapterActions}>
              <button type="button" className={s.syncToBodyBtn}>
                <span className="cnBodyS">{t('syncToBody')}</span>
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-loop.svg`}
                  color={syncIconColor}
                  className={s.syncToBodyIcon}
                />
              </button>
              <span className={s.actionDivider} aria-hidden />
              <button type="button" className={s.chapterToggle} onClick={toggleChapter2}>
                <span className="cnBodyS">{chapter2Open ? t('collapse') : t('expand')}</span>
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/${chapter2Open ? 'system-chevron-top' : 'system-chevron-down'}.svg`}
                  color={chevronColor}
                  className={s.chapterChevron}
                />
              </button>
            </div>
          </div>

          {chapter2Open ? (
            <div className={s.chapterBody}>
              {CHAPTER_FIELD_KEYS.map(({ labelKey, contentKey, tall }) => (
                <ChapterField
                  key={labelKey}
                  label={t(labelKey)}
                  content={t(contentKey)}
                  tall={tall}
                />
              ))}
              <div className={s.fieldGroup}>
                <p className={classNames('cnHeadlineXsStrong', s.fieldLabel)}>{t('fieldWordCount')}</p>
                <div className={s.wordCountRow}>
                  <button type="button" className={classNames(s.wordCountBtn, s.wordCountBtnActive)}>
                    <span className={classNames('cnBodyM', s.wordCountBtnLabel)}>{t('fewerWords')}</span>
                  </button>
                  <button type="button" className={s.wordCountBtn}>
                    <span className={classNames('cnBodyM', s.wordCountBtnLabel)}>{t('moreWords')}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </aside>
  );
}

function ToastStack() {
  const { t } = useTranslation('document-edit-chapters');

  return (
    <div className={s.toastStack} aria-hidden>
      <div className={s.toast}>
        <p className={classNames('cnBodyL', s.toastText)}>{t('toastSyncSuccess')}</p>
      </div>
      <div className={s.toast}>
        <p className={classNames('cnBodyL', s.toastText)}>
          {t('toastSyncFailedPrefix')}
          <span className={s.toastRetryUnderline}>{t('toastSyncFailedRetry')}</span>
        </p>
      </div>
    </div>
  );
}

function UpdatingToast() {
  const { t } = useTranslation('document-edit-chapters');

  return (
    <div className={s.toastStack} role="status" aria-live="polite">
      <div className={s.toast}>
        <p className={classNames('cnBodyL', s.toastText)}>{t('toastUpdatingArticle')}</p>
      </div>
    </div>
  );
}

export function DocumentEditChaptersCopyPage({ isUpdating }: { isUpdating?: boolean } = {}) {
  const { t } = useTranslation('document-edit-chapters');
  const toolbarIconColor = isUpdating ? 'var(--text-primary-disabled)' : 'var(--icon-primary)';

  return (
    <div className={classNames(s.pageRoot, isUpdating && s.pageRootUpdating)} data-theme="light">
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
              <span className="cnHeadlineXsStrong">{t('back')}</span>
            </button>
            <span className={s.toolbarDivider} aria-hidden />
            <div className={s.historyGroup}>
              <HojoRemoteSvgIcon
                url={`${ICON_BASE}/system-undo-send.svg`}
                color={toolbarIconColor}
                className={s.toolbarIcon}
              />
              <span className={s.redoIconWrap}>
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-undo-send.svg`}
                  color={toolbarIconColor}
                  className={classNames(s.toolbarIcon, s.redoIcon)}
                />
              </span>
              <span className={classNames('cnBodyS', s.updatedAt)}>{t('lastUpdated')}</span>
            </div>
          </div>
          <div className={s.docToolbarRight}>
            <OutlineButton icon="system-edit" label={t('manualEdit')} />
            <OutlineButton icon="system-download-alt" label={t('download')} />
            <OutlineButton icon="system-share" label={t('share')} />
          </div>
        </header>

        <div className={s.docBody}>
          <h1 className={classNames('cnHeadlineSStrong', s.docTitle)}>{t('docTitle')}</h1>
          <div className={s.docContent}>
            <p className={classNames('cnBodyL', s.docIntro)}>{t('docIntro')}</p>

            <ChapterOneDocumentSection t={t} isUpdating={isUpdating} />

            {isUpdating ? (
              <button
                type="button"
                disabled
                className={classNames(s.chartBtn, s.chartBtnDisabled, 'cnHeadlineMs')}
              >
                {t('chartGenerateCta')}
              </button>
            ) : null}

            <DrivingFactorsBlock
              title={t('drivingFactorsTitle')}
              showChartBtn={!isUpdating}
              factorKeys={DRIVING_FACTOR_KEYS}
              t={t}
            />
            <DrivingFactorsBlock
              title={t('drivingFactorsTitle')}
              showChartBtn={false}
              factorKeys={DRIVING_FACTOR_KEYS}
              t={t}
            />

            <p className={classNames('cnBodyMTight', s.dataSource)}>{t('dataSource')}</p>
          </div>
        </div>
      </article>

      <SmartEditPanel isUpdating={isUpdating} />
    </div>
  );
}

export default DocumentEditChaptersCopyPage;


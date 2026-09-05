import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_NAV_BACK = '/assets/pa/icon/system/system-nav-back.svg';

type TTabKey = 'chat' | 'document' | 'task';

type TFileItem = {
  key: string;
  active?: boolean;
};

type TFileSection = {
  titleKey: 'finalOutputSection' | 'processOutputSection';
  items: TFileItem[];
};

const TAB_KEYS: TTabKey[] = ['chat', 'document', 'task'];

const TAB_LABEL_KEYS: Record<TTabKey, 'tabChat' | 'tabDocument' | 'tabTask'> = {
  chat: 'tabChat',
  document: 'tabDocument',
  task: 'tabTask',
};

const FILE_SECTIONS: TFileSection[] = [
  {
    titleKey: 'finalOutputSection',
    items: [
      { key: 'fileDesignDraft' },
      { key: 'fileHomeV3Fig', active: true },
      { key: 'fileDetailFig' },
      { key: 'filePlanDoc' },
      { key: 'fileTechPlanMd' },
      { key: 'fileTrackingXlsx' },
    ],
  },
  {
    titleKey: 'processOutputSection',
    items: [
      { key: 'fileRequirementDoc' },
      { key: 'fileHomePrdMd' },
      { key: 'fileMeetingNotes' },
      { key: 'fileReviewDocx' },
      { key: 'fileAiOutput' },
      { key: 'fileMeetingSummaryMd' },
    ],
  },
];

const TOOLBAR_ICONS = [
  { key: 'heading', icon: '/assets/pa/icon/system/system-heading.svg', withChevron: true },
  { key: 'text', icon: '/assets/pa/icon/system/system-text.svg' },
  { key: 'batch', icon: '/assets/pa/icon/system/system-batch.svg' },
  { key: 'unordered-list', icon: '/assets/pa/icon/system/system-unordered-list.svg' },
  { key: 'todo', icon: '/assets/pa/icon/system/system-todo.svg', dividerAfter: true },
  { key: 'bold', icon: '/assets/pa/icon/system/system-bold.svg' },
  { key: 'italic', icon: '/assets/pa/icon/system/system-italic.svg' },
  { key: 'underline', icon: '/assets/pa/icon/system/system-underline.svg' },
  { key: 'strikethrough', icon: '/assets/pa/icon/system/system-strikethrough.svg' },
  { key: 'code', icon: '/assets/pa/icon/system/system-code.svg' },
  { key: 'highlight', icon: '/assets/pa/icon/system/system-highlight.svg', dividerAfter: true },
  { key: 'align-left', icon: '/assets/pa/icon/system/system-align-left.svg' },
  { key: 'align-center', icon: '/assets/pa/icon/system/system-align-center.svg' },
  { key: 'align-right', icon: '/assets/pa/icon/system/system-align-right.svg', dividerAfter: true },
  { key: 'insert-image', icon: '/assets/pa/icon/system/system-insert-image.svg' },
  { key: 'insert-table', icon: '/assets/pa/icon/system/system-insert-table.svg' },
] as const;

const DRIVE_FACTOR_KEYS = ['driveFactor1', 'driveFactor2', 'driveFactor3', 'driveFactor4'] as const;

export function pageConfig() {
  return {
    title: i18n.t('desktopManualEditPageTitle', { ns: 'workspace' }),
  };
}

export default function DesktopWorkspaceManualEditPage() {
  const { t } = useTranslation('workspace');
  const [activeTab] = useState<TTabKey>('document');

  return (
    <DesktopFrameworkShell
      className={s.pageRoot}
      mainClassName={s.mainPanel}
      mainScrollable={false}
      defaultActiveNavIndex={1}
      defaultActiveHistoryIndex={null}
      showProjectList
    >
      <div className={s.manualEdit} aria-label={t('manualEditAria')}>
        <header className={s.pageHeader}>
          <h1 className={classNames('cnHeadlineMsStrong', s.pageTitle)}>{t('manualEditHeaderTitle')}</h1>
        </header>

        <div className={s.tabBar} role="tablist" aria-label={t('tabListAria')}>
          {TAB_KEYS.map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              role="tab"
              aria-selected={activeTab === tabKey}
              className={classNames(
                activeTab === tabKey ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                s.tabBtn,
                activeTab === tabKey ? s.tabBtnActive : s.tabBtnInactive,
              )}
            >
              {t(TAB_LABEL_KEYS[tabKey])}
            </button>
          ))}
        </div>

        <div className={s.headerDivider} aria-hidden />

        <div className={s.workspaceBody}>
          <aside className={s.fileColumn} aria-label={t('fileListAria')}>
            <div className={s.fileListScroll}>
              {FILE_SECTIONS.map((section) => (
                <section key={section.titleKey} className={s.fileSection}>
                  <h2 className={classNames('cnHeadlineXxsStrong', s.fileSectionTitle)}>{t(section.titleKey)}</h2>
                  <ul className={s.fileList}>
                    {section.items.map((item) => (
                      <li key={item.key} className={classNames(item.active && s.fileItemActive)}>
                        <button type="button" className={s.fileItem} aria-current={item.active ? 'true' : undefined}>
                          <span className={classNames('cnBodyMTight', s.fileItemLabel)}>{t(item.key)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </aside>

          <section className={s.editorColumn} aria-label={t('editorAreaAria')}>
            <div className={s.editorHeader}>
              <div className={s.editorHeaderLeft}>
                <button type="button" className={classNames('cnHeadlineXsStrong', s.backBtn)}>
                  <HojoRemoteSvgIcon
                    url={ICON_NAV_BACK}
                    color="var(--icon-primary)"
                    className={s.backIcon}
                  />
                  <span>{t('backButton')}</span>
                </button>
                <span className={s.headerDividerVertical} aria-hidden />
                <div className={s.historyGroup}>
                  <button type="button" className={s.iconBtn} aria-label={t('undoAria')}>
                    <HojoRemoteSvgIcon
                      url="/assets/pa/icon/system/system-undo-send.svg"
                      color="var(--icon-primary)"
                      style={{ fontSize: 16 }}
                    />
                  </button>
                  <button type="button" className={s.iconBtn} aria-label={t('redoAria')}>
                    <HojoRemoteSvgIcon
                      url="/assets/pa/icon/system/system-undo-send.svg"
                      color="var(--icon-primary)"
                      className={s.redoIcon}
                      style={{ fontSize: 16 }}
                    />
                  </button>
                  <span className={classNames('cnBodyS', s.lastUpdated)}>{t('lastUpdated')}</span>
                </div>
              </div>
              <div className={s.editorHeaderActions}>
                <button type="button" className={classNames('cnBodyS', s.actionBtn)}>
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-edit.svg"
                    color="var(--icon-primary)"
                    style={{ fontSize: 16 }}
                  />
                  <span>{t('smartEdit')}</span>
                </button>
                <button type="button" className={classNames('cnBodyS', s.actionBtn)}>
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-download-alt.svg"
                    color="var(--icon-primary)"
                    style={{ fontSize: 16 }}
                  />
                  <span>{t('downloadButton')}</span>
                </button>
                <button type="button" className={classNames('cnBodyS', s.actionBtn)}>
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-share.svg"
                    color="var(--icon-primary)"
                    style={{ fontSize: 16 }}
                  />
                  <span>{t('shareButton')}</span>
                </button>
              </div>
            </div>

            <div className={s.editorToolbarDivider} aria-hidden />

            <div className={s.editorToolbar} role="toolbar" aria-label={t('editorToolbarAria')}>
              {TOOLBAR_ICONS.map((tool) => (
                <React.Fragment key={tool.key}>
                  <button type="button" className={s.toolbarBtn} aria-label={t(`toolbar_${tool.key}`)}>
                    {'withChevron' in tool && tool.withChevron ? (
                      <span className={s.headingGroup}>
                        <HojoRemoteSvgIcon
                          url={tool.icon}
                          color="var(--icon-primary)"
                          style={{ fontSize: 16 }}
                        />
                        <HojoRemoteSvgIcon
                          url="/assets/pa/icon/system/system-chevron-down.svg"
                          color="var(--icon-primary)"
                          className={s.toolbarChevron}
                          style={{ fontSize: 7 }}
                        />
                      </span>
                    ) : (
                      <HojoRemoteSvgIcon
                        url={tool.icon}
                        color="var(--icon-primary)"
                        style={{ fontSize: 16 }}
                      />
                    )}
                  </button>
                  {'dividerAfter' in tool && tool.dividerAfter ? (
                    <span className={s.toolbarDivider} aria-hidden />
                  ) : null}
                </React.Fragment>
              ))}
            </div>

            <div className={s.editorScroll}>
              <article className={s.docContent}>
                <h2 className={classNames('cnHeadlineSStrong', s.docTitle)}>{t('docTitle')}</h2>
                <div className={s.docBody}>
                  <p className={classNames('cnBodyL', s.docParagraph)}>{t('docIntro')}</p>
                  <section className={s.docSection}>
                    <h3 className={classNames('cnBodyXl', s.docSectionTitle)}>{t('docSection1Title')}</h3>
                    <p className={classNames('cnBodyL', s.docParagraph)}>{t('docSection1Body')}</p>
                  </section>
                  <section className={s.docBlock}>
                    <h4 className={classNames('cnHeadlineMsStrong', s.docSubTitle)}>{t('docDriveFactorsTitle')}</h4>
                    <ul className={classNames('cnBodyL', s.docBulletList)}>
                      {DRIVE_FACTOR_KEYS.map((key) => (
                        <li key={key}>{t(key)}</li>
                      ))}
                    </ul>
                  </section>
                  <section className={s.docBlock}>
                    <h4 className={classNames('cnHeadlineMsStrong', s.docSubTitle)}>{t('docDriveFactorsTitle')}</h4>
                    <ul className={classNames('cnBodyL', s.docBulletList)}>
                      {DRIVE_FACTOR_KEYS.map((key) => (
                        <li key={`${key}_2`}>{t(key)}</li>
                      ))}
                    </ul>
                  </section>
                  <p className={classNames('cnBodyMTight', s.docSource)}>{t('docSource')}</p>
                </div>
              </article>
            </div>
          </section>
        </div>
      </div>
    </DesktopFrameworkShell>
  );
}

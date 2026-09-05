import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

type TTabKey = 'chat' | 'document' | 'task';
type TSmartTabKey = 'chapter' | 'overview' | 'ai';

const ICON_NAV_BACK = '/assets/pa/icon/system/system-nav-back.svg';
const TAB_KEYS: TTabKey[] = ['chat', 'document', 'task'];
const SMART_TAB_KEYS: TSmartTabKey[] = ['chapter', 'overview', 'ai'];

const TAB_LABEL_KEYS: Record<TTabKey, 'tabChat' | 'tabDocument' | 'tabTask'> = {
  chat: 'tabChat',
  document: 'tabDocument',
  task: 'tabTask',
};

const SMART_TAB_LABEL_KEYS: Record<TSmartTabKey, 'smartTabChapter' | 'smartTabOverview' | 'smartTabAi'> = {
  chapter: 'smartTabChapter',
  overview: 'smartTabOverview',
  ai: 'smartTabAi',
};

const CHAPTER2_FIELDS = [
  { labelKey: 'fieldSummary', contentKey: 'fieldSummaryContent', boxClassName: s.fieldBoxTall },
  { labelKey: 'fieldKeyContent', contentKey: 'fieldKeyContentValue', boxClassName: s.fieldBoxMax },
  { labelKey: 'fieldViewpoint', contentKey: 'fieldViewpointContent', boxClassName: s.fieldBoxTall },
  { labelKey: 'fieldPeople', contentKey: 'fieldPeopleContent', boxClassName: s.fieldBoxShort },
] as const;

const DRIVE_FACTOR_KEYS = ['driveFactor1', 'driveFactor2', 'driveFactor3', 'driveFactor4'] as const;

export function pageConfig() {
  return {
    title: i18n.t('desktopSmartEditPageTitle', { ns: 'workspace' }),
  };
}

export default function DesktopWorkspaceSmartEditPage() {
  const { t } = useTranslation('workspace');
  const [activeTab] = useState<TTabKey>('document');
  const [activeSmartTab] = useState<TSmartTabKey>('chapter');

  return (
    <DesktopFrameworkShell
      className={s.pageRoot}
      mainClassName={s.mainPanel}
      mainScrollable={false}
      defaultActiveNavIndex={1}
      defaultActiveHistoryIndex={null}
      showProjectList
    >
      <div className={s.smartEditPage} aria-label={t('smartEditAria')}>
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
          <section className={s.docColumn} aria-label={t('editorAreaAria')}>
            <div className={s.docHeader}>
              <div className={s.docHeaderLeft}>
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
                </div>
              </div>
              <div className={s.docHeaderActions}>
                <button type="button" className={classNames('cnBodyS', s.actionBtn)}>
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-edit.svg"
                    color="var(--icon-primary)"
                    style={{ fontSize: 16 }}
                  />
                  <span>{t('manualEditButton')}</span>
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

            <div className={s.docScroll}>
              <article className={s.docContent}>
                <h2 className={classNames('cnHeadlineSStrong', s.docTitle)}>{t('docTitle')}</h2>
                <div className={s.docBody}>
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
                    <button type="button" className={classNames('cnHeadlineMs', s.chartGenerateBtn)}>
                      {t('chartGenerateCta')}
                    </button>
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

          <aside className={s.smartEditColumn} aria-label={t('smartEditPanelAria')}>
            <div className={s.smartEditHeader}>
              <h2 className={classNames('cnHeadlineCustom', s.smartEditTitle)}>{t('smartEditTitle')}</h2>
              <div className={s.smartTabBar} role="tablist" aria-label={t('smartTabListAria')}>
                {SMART_TAB_KEYS.map((tabKey) => (
                  <button
                    key={tabKey}
                    type="button"
                    role="tab"
                    aria-selected={activeSmartTab === tabKey}
                    className={classNames(
                      activeSmartTab === tabKey ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                      s.smartTabBtn,
                      activeSmartTab === tabKey ? s.smartTabBtnActive : s.smartTabBtnInactive,
                    )}
                  >
                    {t(SMART_TAB_LABEL_KEYS[tabKey])}
                  </button>
                ))}
              </div>
              <div className={s.smartEditHeaderDivider} aria-hidden />
            </div>

            <div className={s.chapterListScroll}>
              <div className={s.chapterCard}>
                <span className={classNames('cnHeadlineMsStrong', s.chapterTitle)}>{t('chapter1Title')}</span>
                <button type="button" className={s.chapterToggleBtn}>
                  <span className={classNames('cnBodyS', s.chapterToggleLabel)}>{t('expandChapter')}</span>
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-chevron-down.svg"
                    color="var(--text-secondary)"
                    className={s.chapterChevron}
                    style={{ fontSize: 12 }}
                  />
                </button>
              </div>

              <div className={classNames(s.chapterCard, s.chapterCardExpanded)}>
                <div className={s.chapterCardHeader}>
                  <span className={classNames('cnHeadlineMsStrong', s.chapterTitle)}>{t('chapter2Title')}</span>
                  <div className={s.chapterCardActions}>
                    <button type="button" className={s.updateDocBtn}>
                      <span className={classNames('cnBodyS', s.updateDocLabel)}>{t('updateToDoc')}</span>
                      <HojoRemoteSvgIcon
                        url="/assets/pa/icon/system/system-loop.svg"
                        color="var(--text-secondary)"
                        style={{ fontSize: 12 }}
                      />
                    </button>
                    <span className={s.chapterActionDivider} aria-hidden />
                    <button type="button" className={s.chapterToggleBtn}>
                      <span className={classNames('cnBodyS', s.chapterToggleLabelMuted)}>{t('collapseChapter')}</span>
                      <HojoRemoteSvgIcon
                        url="/assets/pa/icon/system/system-chevron-top.svg"
                        color="var(--text-secondary)"
                        className={s.chapterChevron}
                        style={{ fontSize: 12 }}
                      />
                    </button>
                  </div>
                </div>

                <div className={s.chapterFields}>
                  {CHAPTER2_FIELDS.map((field) => (
                    <div key={field.labelKey} className={s.fieldGroup}>
                      <p className={classNames('cnHeadlineXsStrong', s.fieldLabel)}>{t(field.labelKey)}</p>
                      <div className={classNames(s.fieldBox, field.boxClassName)}>
                        <p className={classNames('cnBodyM', s.fieldContent)}>{t(field.contentKey)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </DesktopFrameworkShell>
  );
}

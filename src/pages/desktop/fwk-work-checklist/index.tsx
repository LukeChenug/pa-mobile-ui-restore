import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'fwk-work-checklist' }),
  };
}

const NAV_KEYS = ['navChat', 'navProject', 'navMeeting', 'navSpace'] as const;
const RECENT_KEYS = ['recent1', 'recent2', 'recent3', 'recent4', 'recent5'] as const;

const FwkWorkChecklistPage: React.FC = () => {
  const { t } = useTranslation('fwk-work-checklist');

  return (
    <div className={s.pageRoot} data-theme="light">
      <div className={s.titlebar}>
        <div className={s.windowControls} aria-hidden>
          <span className={classNames(s.dot, s.red)} />
          <span className={classNames(s.dot, s.yellow)} />
          <span className={classNames(s.dot, s.green)} />
        </div>
        <span className={classNames(s.titlebarBrand, 'cnHeadlineXsStrong')}>{t('pageTitle')}</span>
        <span className={s.titlebarSpacer} aria-hidden />
      </div>

      <div className={s.appShell}>
        <aside className={s.sidebar}>
          <div className={s.sidebarTabs} role="tablist" aria-label={t('navChat')}>
            {NAV_KEYS.map((key, index) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={index === 0}
                className={classNames(s.sidebarTab, index === 0 && s.sidebarTabActive, 'cnBodyS')}
              >
                {t(key)}
              </button>
            ))}
          </div>

          <div className={s.searchBox}>
            <span className={classNames(s.searchPlaceholder, 'cnBodyS')}>{t('searchPlaceholder')}</span>
          </div>

          <p className={classNames(s.recentLabel, 'cnBodyS')}>{t('recentChats')}</p>
          <ul className={s.recentList}>
            {RECENT_KEYS.map((key) => (
              <li key={key}>
                <button type="button" className={classNames(s.recentItem, 'cnBodyS')}>
                  {t(key)}
                </button>
              </li>
            ))}
          </ul>
        </aside>

        <main className={s.main}>
          <p className={classNames(s.projectCode, 'cnBodyS')}>{t('projectCode')}</p>

          <section className={s.goalCard}>
            <h2 className={classNames(s.sectionTitle, 'cnBodyS')}>{t('goalTitle')}</h2>
            <p className={classNames(s.goalBody, 'cnBodyS')}>{t('goalBody')}</p>
            <p className={classNames(s.goalHint, 'cnBodyXs')}>{t('goalHint')}</p>
          </section>

          <header className={s.checklistHeader}>
            <h1 className={classNames(s.checklistTitle, 'cnBodyS')}>{t('checklistTitle')}</h1>
            <p className={classNames(s.checklistSubtitle, 'cnBodyXs')}>{t('checklistSubtitle')}</p>
          </header>

          <section className={s.taskSection}>
            <div className={s.taskSectionHead}>
              <h3 className={classNames(s.taskSectionTitle, 'cnBodyS')}>{t('userSectionTitle')}</h3>
              <span className={classNames(s.taskSectionHint, 'cnBodyXs')}>{t('userSectionHint')}</span>
            </div>

            <article className={s.taskCard}>
              <div className={s.taskCardTop}>
                <div className={s.taskCardTexts}>
                  <p className={classNames(s.taskCardTitle, 'cnBodyS')}>{t('userTask1Title')}</p>
                  <p className={classNames(s.taskCardDesc, 'cnBodyS')}>{t('userTask1Desc')}</p>
                </div>
                <button type="button" className={classNames(s.skipBtn, 'cnBodyS')}>
                  {t('skip')}
                </button>
              </div>
              <p className={classNames(s.taskWarning, 'cnBodyXs')}>{t('userWarning')}</p>
            </article>
          </section>

          <section className={s.taskSection}>
            <h3 className={classNames(s.taskSectionTitle, 'cnBodyS')}>{t('aiSectionTitle')}</h3>

            <article className={s.taskCard}>
              <div className={s.taskCardTop}>
                <div className={s.taskCardTexts}>
                  <p className={classNames(s.taskCardTitle, 'cnBodyS')}>{t('aiTask1Title')}</p>
                  <p className={classNames(s.taskCardDesc, 'cnBodyS')}>{t('aiTask1Desc')}</p>
                </div>
                <button type="button" className={classNames(s.skipBtn, 'cnBodyS')}>
                  {t('skip')}
                </button>
              </div>
            </article>
          </section>

          <section className={s.supplementCard}>
            <div className={s.supplementHead}>
              <h3 className={classNames(s.supplementTitle, 'cnBodyS')}>{t('supplementTitle')}</h3>
              <span className={classNames(s.supplementHint, 'cnBodyXs')}>{t('supplementHint')}</span>
            </div>
            <div className={s.supplementActions}>
              <button type="button" className={classNames(s.supplementBtn, 'cnBodyS')}>
                {t('uploadDoc')}
              </button>
              <button type="button" className={classNames(s.supplementBtn, 'cnBodyS')}>
                {t('pickFromCloud')}
              </button>
            </div>
          </section>

          <section className={s.startCard}>
            <h3 className={classNames(s.startTitle, 'cnBodyS')}>{t('startSectionTitle')}</h3>
            <button type="button" className={classNames(s.startBtn, 'cnBodyS')}>
              {t('startCta')}
            </button>
          </section>
        </main>
      </div>

      <footer className={s.footerBar}>
        <button type="button" className={classNames(s.footerBtn, 'cnBodyS')}>
          {t('footerSkill')}
        </button>
        <button type="button" className={classNames(s.footerBtn, 'cnBodyS')}>
          {t('footerSettings')}
        </button>
      </footer>
    </div>
  );
};

export default FwkWorkChecklistPage;

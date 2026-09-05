import React from 'react';
import classNames from 'classnames';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const WORKBENCH_HERO_LOGO = '/assets/workspace/desktop/workbench-hero-logo-inner.svg';

export function pageConfig() {
  return {
    title: i18n.t('desktopWorkbenchPageTitle', { ns: 'workspace' }),
  };
}

export default function DesktopWorkspacePage() {
  const { t } = useTranslation('workspace');

  return (
    <DesktopFrameworkShell
      className={s.pageRoot}
      mainClassName={s.mainPanel}
      defaultActiveNavIndex={1}
      defaultActiveHistoryIndex={null}
    >
      <section className={s.emptyState} aria-label={t('workbenchEmptyAria')}>
        <div className={s.heroBlock}>
          <div className={s.heroLogoWrap}>
            <img
              src={WORKBENCH_HERO_LOGO}
              alt=""
              className={s.heroLogo}
              width={63}
              height={63}
              decoding="async"
              aria-hidden
            />
          </div>
          <div className={s.heroCopy}>
            <h1 className={classNames('cnHeadlineMStrong', s.heroTitle)}>
              {t('workbenchWelcomePrefix')}
              <span className={s.heroBrand}>{t('workbenchWelcomeBrand')}</span>
              {t('workbenchWelcomeSuffix')}
            </h1>
            <p className={classNames('cnBodyM', s.heroSubtitle)}>{t('workbenchSubtitle')}</p>
          </div>
        </div>
        <button
          type="button"
          className={classNames('cnHeadlineMs', s.addProjectBtn)}
          aria-label={t('addNewProjectAria')}
          onClick={() => history?.push('/desktop/workspace/task-breakdown')}
        >
          {t('addNewProject')}
        </button>
      </section>
    </DesktopFrameworkShell>
  );
}

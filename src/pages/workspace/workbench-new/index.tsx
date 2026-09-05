import React from 'react';
import { useTranslation } from 'react-i18next';
import HojoHeader from '@/components/ui/HojoHeader';
import i18n from '@/i18n/i18next-config';
import headerS from '../shared/mobile-header.module.less';
import s from './index.module.less';

const ICON_CLOSE = '/assets/workspace/mobile/header-close-icon.svg';
const ICON_ADD = '/assets/workspace/mobile/header-add-attachment-icon.svg';
const HERO_LOGO = '/assets/workspace/mobile/workbench-hero-logo-figma.svg';

export function pageConfig() {
  return {
    title: i18n.t('workbenchNewPageTitle', { ns: 'workspace' }),
  };
}

export default function WorkbenchNewPage() {
  const { t } = useTranslation('workspace');

  return (
    <div className={s.page} data-theme="light" aria-label={t('workbenchNewAria')}>
      <HojoHeader
        className={headerS.header}
        title={t('workbenchNewHeaderTitle')}
        backgroundColor="var(--background)"
        backContent={
          <img src={ICON_CLOSE} alt="" className={headerS.headerCloseIcon} aria-hidden />
        }
        rightContent={
          <button type="button" className={headerS.headerIconBtn} aria-label={t('addNewProjectAria')}>
            <img src={ICON_ADD} alt="" className={headerS.headerAddIcon} aria-hidden />
          </button>
        }
      />

      <section className={s.emptyState} aria-label={t('workbenchEmptyAria')}>
        <div className={s.heroBlock}>
          <div className={s.heroLogoWrap}>
            <img src={HERO_LOGO} alt="" className={s.heroLogo} aria-hidden />
          </div>
          <div className={s.heroCopy}>
            <h1 className={`cnHeadlineCustom ${s.heroTitle}`}>
              {t('workbenchWelcomePrefix')}
              <span className={s.heroBrand}>{t('workbenchWelcomeBrand')}</span>
              {t('workbenchWelcomeSuffix')}
            </h1>
            <p className={`cnBodyMTight ${s.heroSubtitle}`}>{t('workbenchSubtitle')}</p>
          </div>
        </div>

        <button type="button" className={`cnHeadlineMs ${s.addProjectBtn}`} aria-label={t('addNewProjectAria')}>
          {t('addNewProject')}
        </button>
      </section>
    </div>
  );
}

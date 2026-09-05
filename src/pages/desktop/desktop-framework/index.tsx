import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const FEATURE_CARDS = [
  { key: 'featureMeeting', icon: 'business-record.svg', isBusiness: true },
  { key: 'featureKnowledge', icon: 'business-knowledge.svg', isBusiness: true },
  { key: 'featureTasks', icon: 'business-focus-tasks.svg', isBusiness: true },
  { key: 'featureTranslate', icon: 'business-translation.svg', isBusiness: true },
] as const;

const PA_LOGO_URL = '/assets/pa/icon/business/business-logo-crspy.svg';

function getIconUrl(icon: string, isBusiness: boolean) {
  return `/assets/pa/icon/${isBusiness ? 'business' : 'system'}/${icon}`;
}

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'desktop-layout' }),
  };
}

const DesktopLayoutPage: React.FC = () => {
  const { t } = useTranslation('desktop-layout');

  return (
    <DesktopFrameworkShell>
      <div className={s.homeContent}>
        <section className={s.heroSection}>
          <HojoRemoteSvgIcon url={PA_LOGO_URL} className={s.heroLogo} style={{ fontSize: 40 }} />
          <h1 className={classNames(s.heroTitle, 'cnHeadlineL')}>
            {t('heroHello')}
            <span className={s.heroBrand}>{t('heroGreeting')}</span>
          </h1>
          <p className={classNames(s.heroSubtitle, 'cnBodyM')}>{t('heroSubtitle')}</p>
        </section>

        <section className={s.featureGrid} aria-label={t('featureSectionAria')}>
          {FEATURE_CARDS.map((card) => (
            <button key={card.key} type="button" className={s.featureCard}>
              <HojoRemoteSvgIcon
                url={getIconUrl(card.icon, card.isBusiness)}
                className={s.featureIcon}
                style={{ fontSize: 24 }}
              />
              <span className={classNames(s.featureTitle, 'cnBodyS')}>{t(`${card.key}Title`)}</span>
              <span className={classNames(s.featureDesc, 'cnBodyXs')}>{t(`${card.key}Desc`)}</span>
            </button>
          ))}
        </section>
      </div>
    </DesktopFrameworkShell>
  );
};

export default DesktopLayoutPage;

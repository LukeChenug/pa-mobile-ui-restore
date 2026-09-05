import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import i18n from '@/i18n/i18next-config';
import WorkspaceComposer from '../workspace/shared/WorkspaceComposer';
import s from './index.module.less';

const HERO_LOGO = '/assets/workspace/desktop/workbench-hero-logo-inner.svg';
const ICON_NOW = '/assets/pa/icon/system/system-now.svg';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'home-framework-click-state' }),
  };
}

export default function HomeFrameworkClickStatePage() {
  const { t } = useTranslation('home-framework-click-state');

  return (
    <div className={s.pageRoot}>
      <DesktopFrameworkShell
        mainClassName={s.mainPanel}
        mainScrollable={false}
        activeNavIndices={[0, 1]}
        activeHistoryIndices={[0, 1]}
        showProjectList
      >
        <div className={s.pageLayout} aria-label={t('pageAria')}>
          <section className={s.chatArea} aria-label={t('chatAreaAria')}>
            <button type="button" className={s.nowToggleBtn} aria-label={t('nowPanelToggleAria')}>
              <img src={ICON_NOW} alt="" className={s.nowToggleIcon} width={24} height={24} decoding="async" aria-hidden />
            </button>

            <div className={s.chatContent}>
              <div className={s.heroAndComposer}>
                <div className={s.heroBlock}>
                  <div className={s.heroLogoWrap}>
                    <img src={HERO_LOGO} alt="" className={s.heroLogo} width={63} height={63} decoding="async" aria-hidden />
                  </div>
                  <div className={s.heroCopy}>
                    <h1 className={classNames('cnHeadlineMStrong', s.heroTitle)}>
                      {t('heroPrefix')}
                      <span className={s.heroBrand}>{t('heroBrand')}</span>
                    </h1>
                    <p className={classNames('cnBodyMTight', s.heroSubtitle)}>{t('heroSubtitle')}</p>
                  </div>
                </div>

                <WorkspaceComposer
                  wrapClassName={s.composerSlot}
                  composerClassName={s.composerCard}
                  inputRowClassName={s.composerInputRow}
                />
              </div>
            </div>
          </section>
        </div>
      </DesktopFrameworkShell>
    </div>
  );
}

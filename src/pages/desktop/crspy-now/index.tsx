import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoEmptyContent from '@/components/ui/HojoEmptyContent';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import WorkspaceComposer from '../workspace/shared/WorkspaceComposer';
import s from './index.module.less';

const ASSET_BASE = '/assets/workspace/desktop/crspy-now';
const HERO_LOGO = '/assets/workspace/desktop/workbench-hero-logo-inner.svg';
const ICON_CLOSE = '/assets/pa/icon/system/system-close-outline.svg';
const ICON_NOW = '/assets/pa/icon/system/system-now.svg';
const EMPTY_NOW_PANEL_SVG = '/assets/workspace/desktop/crspy-now/empty-now-panel-80.svg';

type TNowTabKey = 'schedule' | 'task' | 'usability' | 'contacts' | 'goals';

const NOW_TABS: Array<{ key: TNowTabKey; labelKey: string; countKey: string }> = [
  { key: 'schedule', labelKey: 'nowTabSchedule', countKey: 'nowTabScheduleCount' },
  { key: 'task', labelKey: 'nowTabTask', countKey: 'nowTabTaskCount' },
  { key: 'usability', labelKey: 'nowTabUsability', countKey: 'nowTabUsabilityCount' },
  { key: 'contacts', labelKey: 'nowTabContacts', countKey: 'nowTabContactsCount' },
  { key: 'goals', labelKey: 'nowTabGoals', countKey: 'nowTabGoalsCount' },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'crspy-now' }),
  };
}

function NowPanelContent({
  activeTab,
  onTabChange,
}: {
  activeTab: TNowTabKey;
  onTabChange: (key: TNowTabKey) => void;
}) {
  const { t } = useTranslation('crspy-now');

  return (
    <div className={s.nowPanelBody} aria-label={t('nowPanelAria')}>
      <div className={s.nowPanelTop}>
        <div className={s.nowPanelHeader}>
          <h2 className={classNames('cnHeadlineCustom', s.nowPanelTitle)}>{t('nowPanelTitle')}</h2>
          <button type="button" className={s.nowPanelCloseBtn} aria-label={t('nowPanelCloseAria')}>
            <img src={`${ASSET_BASE}/close-btn-bg.svg`} alt="" className={s.nowPanelCloseBg} aria-hidden />
            <span className={s.nowPanelCloseIcon}>
              <HojoRemoteSvgIcon url={ICON_CLOSE} color="var(--icon-primary)" style={{ fontSize: 16 }} />
            </span>
          </button>
        </div>

        <div className={s.nowTabBar} role="tablist" aria-label={t('nowTabListAria')}>
          {NOW_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={classNames(s.nowTab, isActive && s.nowTabActive)}
                onClick={() => onTabChange(tab.key)}
              >
                <span className={isActive ? 'cnHeadlineMsStrong' : 'cnHeadlineMs'}>{t(tab.labelKey)}</span>
                <span className={classNames('cnBodyS', s.nowTabCount)}>{t(tab.countKey)}</span>
              </button>
            );
          })}
        </div>

        <div className={s.nowPanelDivider} aria-hidden />
      </div>

      <div className={s.nowEmptyState}>
        <HojoEmptyContent
          svgSrc={EMPTY_NOW_PANEL_SVG}
          title={t('nowEmptyTitle')}
          style={{ width: 126, gap: 0 }}
        />
      </div>
    </div>
  );
}

export default function CrspyNowPage() {
  const { t } = useTranslation('crspy-now');
  const [activeTab, setActiveTab] = useState<TNowTabKey>('goals');

  return (
    <div className={s.pageRoot}>
      <DesktopFrameworkShell
        mainClassName={s.mainPanel}
        mainScrollable={false}
        defaultActiveNavIndex={0}
        defaultActiveHistoryIndex={null}
        rightPanel={<NowPanelContent activeTab={activeTab} onTabChange={setActiveTab} />}
        rightPanelClassName={s.nowPanel}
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

import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import HojoHeader from '@/components/ui/HojoHeader';
import i18n from '@/i18n/i18next-config';
import headerS from '../shared/mobile-header.module.less';
import s from './index.module.less';

const ICON_CLOSE = '/assets/workspace/mobile/header-close-icon.svg';

const THREAD_KEYS = ['thread1', 'thread2', 'thread3', 'thread4', 'thread5', 'thread6', 'thread7'] as const;

type TTabKey = 'chat' | 'document';

export function pageConfig() {
  return {
    title: i18n.t('taskPlanPageTitle', { ns: 'workspace' }),
  };
}

export default function TaskPlanPage() {
  const { t } = useTranslation('workspace');
  const [activeTab, setActiveTab] = useState<TTabKey>('chat');

  return (
    <div className={s.page} data-theme="light" aria-label={t('taskPlanAria')}>
      <HojoHeader
        className={headerS.header}
        title={t('taskPlanHeaderTitle')}
        backgroundColor="var(--background)"
        backContent={
          <img src={ICON_CLOSE} alt="" className={headerS.headerCloseIcon} aria-hidden />
        }
      />

      <main className={s.body}>
        <div className={s.tabBar} role="tablist" aria-label={t('taskPlanTabListAria')}>
          {(['chat', 'document'] as const).map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              role="tab"
              aria-selected={activeTab === tabKey}
              className={classNames(
                'cnBodyS',
                s.tabBtn,
                activeTab === tabKey ? s.tabBtnActive : s.tabBtnInactive,
              )}
              onClick={() => setActiveTab(tabKey)}
            >
              {t(tabKey === 'chat' ? 'tabChat' : 'tabDocument')}
            </button>
          ))}
        </div>

        <div className={s.listScroll}>
          <ul className={s.list} aria-label={t('taskPlanListAria')}>
            {THREAD_KEYS.map((key) => (
              <li key={key} className={s.card}>
                <h2 className={classNames('cnHeadlineMsStrong', s.cardTitle)}>{t(key)}</h2>
                <p className={classNames('cnBodyMTight', s.cardSubtitle)}>{t('taskPlanLastQuery')}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className={s.footerSpacer} aria-hidden />
        <div className={s.footer}>
          <button type="button" className={classNames('cnHeadlineMs', s.newChatBtn)} aria-label={t('newProjectChat')}>
            {t('newProjectChat')}
          </button>
        </div>
      </main>
    </div>
  );
}

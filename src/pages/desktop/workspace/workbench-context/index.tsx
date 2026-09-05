import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import WorkspaceComposer from '../shared/WorkspaceComposer';
import s from './index.module.less';

const ASSET_BASE = '/assets/workspace/desktop/workbench-context';
const ICON_ADD = '/assets/pa/icon/system/system-schedule-add-attachment.svg';

type TThreadItem = {
  key: string;
  timeKey: string;
  active?: boolean;
};

type TContextItem = {
  key: string;
  icon: string;
};

type TTabKey = 'chat' | 'document' | 'task';

const THREAD_ITEMS: TThreadItem[] = [
  { key: 'thread1', timeKey: 'thread1Time', active: true },
  { key: 'thread2', timeKey: 'thread2Time' },
  { key: 'thread3', timeKey: 'thread3Time' },
  { key: 'thread4', timeKey: 'thread4Time' },
  { key: 'thread5', timeKey: 'thread5Time' },
];

const CONTEXT_ITEMS: TContextItem[] = [
  { key: 'contextItem1', icon: '/assets/pa/icon/system/system-language.svg' },
  { key: 'contextItem2', icon: '/assets/pa/icon/system/system-file.svg' },
  { key: 'contextItem3', icon: '/assets/pa/icon/system/system-file.svg' },
  { key: 'contextItem4', icon: '/assets/pa/icon/system/system-file-word.svg' },
];

const REQUIREMENT_KEYS = ['requirement1', 'requirement2', 'requirement3'] as const;

const TAB_KEYS: TTabKey[] = ['chat', 'document', 'task'];

const TAB_LABEL_KEYS: Record<TTabKey, 'tabChat' | 'tabDocument' | 'tabTask'> = {
  chat: 'tabChat',
  document: 'tabDocument',
  task: 'tabTask',
};

export function pageConfig() {
  return {
    title: i18n.t('desktopWorkbenchContextPageTitle', { ns: 'workspace' }),
  };
}

export default function DesktopWorkspaceWorkbenchContextPage() {
  const { t } = useTranslation('workspace');
  const [activeTab, setActiveTab] = useState<TTabKey>('chat');
  const [isContextOpen, setIsContextOpen] = useState(true);

  return (
    <DesktopFrameworkShell
      className={s.pageRoot}
      mainClassName={s.mainPanel}
      mainScrollable={false}
      defaultActiveNavIndex={1}
      defaultActiveHistoryIndex={null}
      showProjectList
    >
      <div className={s.workbenchContext} aria-label={t('workbenchContextAria')}>
        <header className={s.pageHeader}>
          <h1 className={classNames('cnHeadlineMsStrong', s.pageTitle)}>{t('workbenchContextHeaderTitle')}</h1>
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
              onClick={() => setActiveTab(tabKey)}
            >
              {t(TAB_LABEL_KEYS[tabKey])}
            </button>
          ))}
        </div>

        <div className={s.headerDivider} aria-hidden />

        <div className={s.workspaceBody}>
          <aside className={s.threadColumn} aria-label={t('threadListAria')}>
            <button type="button" className={classNames('cnHeadlineMs', s.newThreadBtn)}>
              <span className={s.newThreadBtnIcon} aria-hidden>
                <HojoRemoteSvgIcon
                  url={ICON_ADD}
                  color="var(--icon-primary)"
                  style={{ fontSize: 16 }}
                />
              </span>
              <span>{t('newProjectChat')}</span>
            </button>

            <div className={s.threadListScroll}>
              <ul className={s.threadList}>
                {THREAD_ITEMS.map((item) => (
                  <li key={item.key} className={classNames(item.active && s.threadItemActive)}>
                    <button
                      type="button"
                      className={s.threadItem}
                      aria-current={item.active ? 'true' : undefined}
                    >
                      <span className={classNames('cnBodyMTight', s.threadTitle)}>{t(item.key)}</span>
                      <span className={classNames('cnBodyS', s.threadTime)}>{t(item.timeKey)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <section className={s.chatColumn} aria-label={t('chatAreaAria')}>
            <div className={s.chatHeader}>
              <div className={s.contextWrap}>
                <button
                  type="button"
                  className={classNames('cnHeadlineXsStrong', s.contextBtn)}
                  aria-expanded={isContextOpen}
                  aria-controls="workbench-context-panel"
                  onClick={() => setIsContextOpen((open) => !open)}
                >
                  <span>{t('contextButton')}</span>
                  <img src={`${ASSET_BASE}/chevron-down.svg`} alt="" className={s.contextChevron} width={16} height={16} decoding="async" aria-hidden />
                </button>

                {isContextOpen ? (
                  <div id="workbench-context-panel" className={s.contextPanel} role="region" aria-label={t('contextPanelTitle')}>
                    <div className={s.contextPanelInner}>
                      <p className={classNames('cnBodyMTight', s.contextPanelTitle)}>{t('contextPanelTitle')}</p>
                      <ul className={s.contextList}>
                        {CONTEXT_ITEMS.map((item, index) => (
                          <li key={item.key} className={classNames(index === 1 && s.contextListItemWrapHighlight)}>
                            <button type="button" className={s.contextListItem}>
                              <span className={s.contextItemIcon} aria-hidden>
                                <HojoRemoteSvgIcon url={item.icon} color="var(--icon-primary)" style={{ fontSize: 16 }} />
                              </span>
                              <span className={classNames('cnBodyMTight', s.contextItemLabel)}>{t(item.key)}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            <div className={s.chatScroll}>
              <div className={s.chatContent}>
                <div className={s.userBubbleWrap}>
                  <div className={s.userBubble}>
                    <p className={classNames('cnBodyMTight', s.userBubbleText)}>{t('userMessage')}</p>
                  </div>
                </div>

                <article className={s.assistantBlock}>
                  <div className={s.thinkingRow}>
                    <img src={`${ASSET_BASE}/thinking-icon.svg`} alt="" className={s.thinkingIcon} width={15} height={12} decoding="async" aria-hidden />
                    <span className={classNames('cnBodyMTight', s.thinkingLabel)}>{t('thinkingLabel')}</span>
                  </div>
                  <p className={classNames('cnHeadlineMsStrong', s.assistantLead)}>{t('assistantLead')}</p>
                  <ul className={classNames('cnBodyL', s.requirementList)}>
                    {REQUIREMENT_KEYS.map((key) => (
                      <li key={key}>{t(key)}</li>
                    ))}
                  </ul>
                  <p className={classNames('cnBodyL', s.assistantTail)}>{t('assistantTail')}</p>
                </article>
              </div>
            </div>

            <WorkspaceComposer />
          </section>
        </div>
      </div>
    </DesktopFrameworkShell>
  );
}

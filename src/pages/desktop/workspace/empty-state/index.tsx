import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_DOCUMENT = '/assets/pa/icon/illust/illust-document.svg';

type TTabKey = 'chat' | 'document' | 'task';

const TAB_KEYS: TTabKey[] = ['chat', 'document', 'task'];

const TAB_LABEL_KEYS: Record<TTabKey, 'tabChat' | 'tabDocument' | 'tabTask'> = {
  chat: 'tabChat',
  document: 'tabDocument',
  task: 'tabTask',
};

export function pageConfig() {
  return {
    title: i18n.t('desktopEmptyStatePageTitle', { ns: 'workspace' }),
  };
}

function EmptyOutputBlock({ label }: { label: string }) {
  return (
    <div className={s.emptyBlock}>
      <HojoRemoteSvgIcon url={ICON_DOCUMENT} className={s.emptyIcon} style={{ fontSize: 80 }} />
      <p className={classNames('cnHeadlineXsStrong', s.emptyLabel)}>{label}</p>
    </div>
  );
}

export default function DesktopWorkspaceEmptyStatePage() {
  const { t } = useTranslation('workspace');
  const activeTab: TTabKey = 'document';

  return (
    <DesktopFrameworkShell
      className={s.pageRoot}
      mainClassName={s.mainPanel}
      mainScrollable={false}
      defaultActiveNavIndex={1}
      defaultActiveHistoryIndex={null}
      showProjectList
    >
      <div className={s.emptyStatePage} aria-label={t('emptyStateAria')}>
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
            >
              {t(TAB_LABEL_KEYS[tabKey])}
            </button>
          ))}
        </div>

        <div className={s.headerDivider} aria-hidden />

        <div className={s.splitBody} aria-label={t('documentEmptySplitAria')}>
          <section className={s.leftPane} aria-label={t('documentEmptyLeftPaneAria')}>
            <EmptyOutputBlock label={t('emptyOutputLabel')} />
          </section>
          <section className={s.rightPane} aria-label={t('documentEmptyRightPaneAria')}>
            <EmptyOutputBlock label={t('emptyOutputLabel')} />
          </section>
        </div>
      </div>
    </DesktopFrameworkShell>
  );
}

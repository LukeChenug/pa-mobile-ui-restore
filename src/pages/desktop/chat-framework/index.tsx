import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import WorkspaceComposer from '../workspace/shared/WorkspaceComposer';
import s from './index.module.less';

const ICON_KG = '/assets/pa/icon/business/icon-pa-kg-s.svg';
const ICON_VOLUME = '/assets/pa/icon/system/system-volume-on.svg';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'chat-framework' }),
  };
}

export default function ChatFrameworkPage() {
  const { t } = useTranslation('chat-framework');

  return (
    <div className={s.pageRoot} data-theme="light">
      <DesktopFrameworkShell
        className={s.shellFill}
        mainClassName={s.mainPanel}
        mainScrollable={false}
        showProjectList
        defaultActiveNavIndex={0}
        defaultActiveHistoryIndex={2}
      >
        <div className={s.pageLayout} aria-label={t('pageAria')}>
          <section className={s.chatArea} aria-label={t('chatAreaAria')}>
            <header className={s.chatHeader}>
              <h1 className={classNames('cnHeadlineXsStrong', s.chatTitle)}>{t('chatTitle')}</h1>
              <div className={s.chatHeaderActions}>
                <button type="button" className={s.chatHeaderBtn} aria-label={t('headerActionLeftAria')}>
                  <HojoRemoteSvgIcon url={ICON_KG} style={{ fontSize: 24 }} />
                </button>
                <button type="button" className={s.chatHeaderBtn} aria-label={t('headerActionRightAria')}>
                  <HojoRemoteSvgIcon url={ICON_VOLUME} style={{ fontSize: 24 }} />
                </button>
              </div>
            </header>
            <div className={s.chatHeaderDivider} aria-hidden />

            <div className={s.chatBody} aria-hidden />

            <div className={s.composerFooter}>
              <WorkspaceComposer
                wrapClassName={s.composerSlot}
                composerClassName={s.composerCard}
                inputRowClassName={s.composerInputRow}
                placeholder={t('composerPlaceholder')}
              />
              <p className={classNames('cnBodyXs', s.aiDisclaimer)}>
                {i18n.t('aiDisclaimer', { ns: 'chat-framework', lng: 'zh-CN' })}
              </p>
            </div>
          </section>
        </div>
      </DesktopFrameworkShell>
    </div>
  );
}

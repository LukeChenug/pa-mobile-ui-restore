import React, { useCallback, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_CLOSE = '/assets/pa/icon/system/system-close-filled.svg';
const ICON_ADD = '/assets/pa/icon/system/system-schedule-add-attachment.svg';
const ICON_CHATGPT = '/assets/pa/icon/business/business-logo-chatgpt.svg';
const ICON_CHEVRON_DOWN = '/assets/pa/icon/system/system-chevron-down.svg';
const ICON_MIC = '/assets/pa/icon/system/system-microphone.svg';
const ICON_SEND = '/assets/pa/icon/system/system-send.svg';

type TEditTab = 'chapters' | 'overview' | 'ai';

const TAB_ITEMS: { id: TEditTab; labelKey: 'tabChapters' | 'tabOverview' | 'tabAi' }[] = [
  { id: 'chapters', labelKey: 'tabChapters' },
  { id: 'overview', labelKey: 'tabOverview' },
  { id: 'ai', labelKey: 'tabAi' },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'selection-add-to-chat' }),
  };
}

export default function SelectionAddToChatPage() {
  const { t } = useTranslation('selection-add-to-chat');
  const [activeTab, setActiveTab] = useState<TEditTab>('ai');
  const [prompt, setPrompt] = useState('');
  const [quoteVisible, setQuoteVisible] = useState(true);

  const onClearQuote = useCallback(() => {
    setQuoteVisible(false);
  }, []);

  return (
    <div className={s.pageRoot} data-theme="light">
      <div className={s.panel}>
        <header className={s.panelHeader}>
          <h1 className={classNames('cnHeadlineSStrong', s.panelTitle)}>{t('panelTitle')}</h1>
          <nav className={s.tabRow} aria-label={t('tabNavAria')}>
            {TAB_ITEMS.map((tab, index) => (
              <React.Fragment key={tab.id}>
                {index > 0 ? <span className={s.tabDivider} aria-hidden /> : null}
                <button
                  type="button"
                  className={classNames(
                    activeTab === tab.id ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                    s.tabBtn,
                    activeTab === tab.id ? s.tabBtnActive : s.tabBtnInactive,
                  )}
                  aria-current={activeTab === tab.id ? 'page' : undefined}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {t(tab.labelKey)}
                </button>
              </React.Fragment>
            ))}
          </nav>
          <div className={s.headerDivider} aria-hidden />
        </header>

        <main className={s.panelBody} aria-label={t('contentAria')} />

        <section className={s.aiComposer} aria-label={t('composerAria')}>
          {quoteVisible ? (
            <div className={s.quoteRow}>
              <div className={s.quoteMain}>
                <span className={s.quoteAccent} aria-hidden />
                <p className={classNames('cnBodyMTight', s.quoteText)}>{t('quoteSample')}</p>
              </div>
              <button
                type="button"
                className={s.quoteClearBtn}
                aria-label={t('clearQuoteAria')}
                onClick={onClearQuote}
              >
                <span className={s.quoteClearIconWrap}>
                  <HojoRemoteSvgIcon
                    url={ICON_CLOSE}
                    color="var(--text-inverse)"
                    style={{ fontSize: 10 }}
                  />
                </span>
              </button>
            </div>
          ) : null}

          <div className={s.promptBlock}>
            <label className={s.promptLabel}>
              <span className={classNames('cnBodyMTight', s.promptPlaceholder)}>{t('askAiPlaceholder')}</span>
              <textarea
                className={classNames('cnBodyMTight', s.promptInput)}
                value={prompt}
                placeholder={t('askAiPlaceholder')}
                onChange={(e) => setPrompt(e.target.value)}
                rows={2}
                aria-label={t('askAiPlaceholder')}
              />
            </label>

            <div className={s.toolbar}>
              <div className={s.toolbarLeft}>
                <button type="button" className={s.iconPill} aria-label={t('addAttachmentAria')}>
                  <HojoRemoteSvgIcon url={ICON_ADD} style={{ fontSize: 16 }} />
                </button>
                <button type="button" className={classNames(s.modelPill, 'cnBodyS')} aria-label={t('modelPickerAria')}>
                  <HojoRemoteSvgIcon url={ICON_CHATGPT} style={{ fontSize: 14 }} />
                  <span>{t('modelChatGpt')}</span>
                  <HojoRemoteSvgIcon
                    url={ICON_CHEVRON_DOWN}
                    color="var(--text-inverse)"
                    style={{ fontSize: 12 }}
                    className={s.modelChevron}
                  />
                </button>
              </div>
              <div className={s.toolbarRight}>
                <button type="button" className={s.iconPill} aria-label={t('voiceInputAria')}>
                  <HojoRemoteSvgIcon url={ICON_MIC} style={{ fontSize: 16 }} />
                </button>
                <button
                  type="button"
                  className={classNames(s.sendPill, !prompt.trim() && s.sendPillDisabled)}
                  disabled={!prompt.trim()}
                  aria-label={t('sendAria')}
                >
                  <HojoRemoteSvgIcon
                    url={ICON_SEND}
                    color="var(--text-inverse)"
                    style={{ fontSize: 16 }}
                  />
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from 'antd';
import s from './index.module.less';

const AiKnowledgeBase: React.FC = () => {
  const { t } = useTranslation('ai-knowledge-base');
  const [inputValue, setInputValue] = useState('');

  return (
    <div className={s.aiKnowledgeBase} data-theme="light">
      <div className={s.titlebar}>
        <div className={s.windowControls}>
          <div className={`${s.dot} ${s.red}`} />
          <div className={`${s.dot} ${s.yellow}`} />
          <div className={`${s.dot} ${s.green}`} />
        </div>
        <div className={`cnHeadlineXsStrong ${s.appTitle}`}>
          <svg viewBox="0 0 24 24">
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
          </svg>
          {t('pageTitle')}
        </div>
        <div style={{ width: 52 }} />
      </div>

      <div className={s.appContainer}>
        <aside className={s.sidebar}>
          <button type="button" className={`cnHeadlineXsStrong ${s.newChatBtn}`}>
            <svg
              viewBox="0 0 24 24"
              style={{ width: 18, height: 18, stroke: 'currentColor', fill: 'none', strokeWidth: 2.5 }}
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
            {t('newChat')}
          </button>

          <div className={s.navSection}>
            <span className={`cnHeadlineXxsStrong ${s.navLabel}`}>{t('coreFunctions')}</span>
            <a href="#" className={`cnBodyM ${s.navItem} ${s.active}`}>
              <svg viewBox="0 0 24 24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              {t('smartQA')}
            </a>
            <a href="#" className={`cnBodyM ${s.navItem}`}>
              <svg viewBox="0 0 24 24">
                <path d="M12 2a10 10 0 1 0 10 10H12V2Z" />
                <path d="M12 2a10 10 0 0 1 10 10h-7.5a2.5 2.5 0 0 1-2.5-2.5V2Z" />
              </svg>
              {t('logicalReasoning')}
            </a>
            <a href="#" className={`cnBodyM ${s.navItem}`}>
              <svg viewBox="0 0 24 24">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5z" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              {t('projectKnowledge')}
            </a>
          </div>

          <div className={s.navSection}>
            <span className={`cnHeadlineXxsStrong ${s.navLabel}`}>{t('recentChats')}</span>
            <a href="#" className={`cnBodyM ${s.navItem}`}>
              <svg viewBox="0 0 24 24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              {t('recentChat1')}
            </a>
            <a href="#" className={`cnBodyM ${s.navItem}`}>
              <svg viewBox="0 0 24 24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              {t('recentChat2')}
            </a>
          </div>
        </aside>

        <main className={s.mainContent}>
          <div className={s.chatHistory}>
            <div className={s.welcomeHero}>
              <h1 className="cnDisplayXsStrong">{t('welcomeTitle')}</h1>
              <p className="cnBodyL">{t('welcomeDesc')}</p>
            </div>

            <div className={`${s.bubbleContainer} ${s.user}`}>
              <div className={`${s.avatar} ${s.user}`}>
                <svg viewBox="0 0 24 24">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
              <div className={`cnBodyM ${s.bubble} ${s.user}`}>{t('userMessage1')}</div>
            </div>

            <div className={s.bubbleContainer}>
              <div className={`${s.avatar} ${s.ai}`}>
                <svg viewBox="0 0 24 24">
                  <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                </svg>
              </div>
              <div className={`cnBodyM ${s.bubble} ${s.ai} ${s.streamingText}`}>
                {t('aiMessageLoading')} <br />
                <br />
                {t('aiMessage1')}
                <br />
                {t('aiMessage2')}
              </div>
            </div>
          </div>

          <div className={s.inputContainer}>
            <div className={s.quickPrompts}>
              <div className={`cnBodyS ${s.promptChip}`}>{t('promptChip1')}</div>
              <div className={`cnBodyS ${s.promptChip}`}>{t('promptChip2')}</div>
              <div className={`cnBodyS ${s.promptChip}`}>{t('promptChip3')}</div>
            </div>
            <div className={s.inputBox}>
              <div className={s.inputActions}>
                <button className={s.actionBtn} title="上传文件">
                  <svg viewBox="0 0 24 24">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </button>
                <button className={s.actionBtn} title="语音输入">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="23" />
                    <line x1="8" y1="23" x2="16" y2="23" />
                  </svg>
                </button>
              </div>
              <Input.TextArea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t('inputPlaceholder')}
                autoSize={{ minRows: 1, maxRows: 8 }}
                variant="borderless"
                rootClassName={s.textareaRoot}
                classNames={{ textarea: 'cnBodyM' }}
              />
              <button className={s.sendBtn}>
                <svg viewBox="0 0 24 24">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polyline points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
            <div className={`cnBodyS ${s.inputHint}`}>{t('inputHint')}</div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AiKnowledgeBase;

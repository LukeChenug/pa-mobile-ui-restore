import React, { useCallback } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import showHojoMessage from '@/components/ui/HojoMessage';
import {
  PaIconMore,
  PaIconMicrophone,
  PaIconLanguage,
  PaIconVoiceInput,
} from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ASSET_HOME = '/assets/main/translation-agent-home';
const ASSET_INPUT = '/assets/main/translation-agent-input';

export function pageConfig() {
  return {
    title: i18n.t('menuTitleInput', { ns: 'translation-agent-home' }),
  };
}

export default function TranslationAgentInputPage() {
  const { t } = useTranslation('translation-agent-home');

  const handleMore = () => {
    showHojoMessage({ content: t('a11yMore'), showIcon: false });
  };

  const handleSpeak = () => {
    showHojoMessage({ content: t('a11ySpeakTranslation'), showIcon: false });
  };

  const handleCopy = useCallback(async () => {
    const text = t('demoTranslatedText');
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // ignore
    }
    showHojoMessage({ content: t('toastCopied'), showIcon: false });
  }, [t]);

  return (
    <div className={s.page} data-theme="light">
      <div className={s.mainColumn}>
        <div className={s.heroSheet}>
          <header className={s.topBar}>
            <button type="button" className={s.iconBtn} onClick={() => history?.back()} aria-label={t('a11yClose')}>
              <img src={`${ASSET_HOME}/header-close-24.svg`} alt="" aria-hidden className={s.icon24} />
            </button>
            <button type="button" className={s.iconBtn} onClick={handleMore} aria-label={t('a11yMore')}>
              <PaIconMore size={24} className={s.icon24} />
            </button>
          </header>

          <div className={s.titleBlock}>
            <PaIconLanguage className={s.titleIcon} />
            <h1 className={`cnHeadlineCustom ${s.pageTitle}`}>{t('pageTitle')}</h1>
          </div>

          <div className={s.sheetInner}>
            <section className={s.inputCard}>
              <div className={s.inputCardStack}>
                <div className={s.inputCardMain}>
                  <p className={`cnBodyXl ${s.sourceText}`}>{t('demoSourceText')}</p>
                  <img
                    src={`${ASSET_INPUT}/input-divider.svg`}
                    alt=""
                    aria-hidden
                    className={s.inputDivider}
                  />
                  <div className={s.resultBlock}>
                    <p className={`cnHeadlineCustom ${s.translatedText}`}>{t('demoTranslatedText')}</p>
                    <div className={s.actionRow}>
                      <button type="button" className={s.iconActionBtn} onClick={handleSpeak} aria-label={t('a11ySpeakTranslation')}>
                        <PaIconMicrophone size={20} className={s.actionIcon} />
                      </button>
                      <button type="button" className={s.iconActionBtn} onClick={handleCopy} aria-label={t('a11yCopyTranslation')}>
                        <img src={`${ASSET_INPUT}/action-copy-20.svg`} alt="" aria-hidden className={s.actionIcon} />
                      </button>
                    </div>
                  </div>
                </div>
                <div className={s.inputCardFooter}>
                  <div className={s.langPill} role="group" aria-label={t('langSwapAria')}>
                    <span className={s.langPair}>
                      <span className={`cnBodyMTight ${s.langLabel}`}>{t('langSource')}</span>
                      <img src={`${ASSET_HOME}/lang-chevron-12.svg`} alt="" aria-hidden className={s.langChevron} />
                    </span>
                    <img src={`${ASSET_HOME}/lang-swap-16.svg`} alt="" aria-hidden className={s.langSwapIcon} />
                    <span className={s.langPair}>
                      <span className={`cnBodyMTight ${s.langLabel}`}>{t('langTarget')}</span>
                      <img src={`${ASSET_HOME}/lang-chevron-12.svg`} alt="" aria-hidden className={s.langChevron} />
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <div className={s.modeRow}>
              <article className={s.modeCard}>
                <div className={s.modeCardInner}>
                  <PaIconMicrophone className={s.modeIcon} />
                  <div className={s.modeTexts}>
                    <h2 className={`cnHeadlineMsStrong ${s.modeTitle}`}>{t('modeFaceToFaceTitle')}</h2>
                    <p className={`cnBodyS ${s.modeDescSingle}`}>{t('modeFaceToFaceDesc')}</p>
                  </div>
                </div>
              </article>
              <article className={s.modeCard}>
                <div className={s.modeCardInner}>
                  <PaIconVoiceInput className={s.modeIcon} />
                  <div className={s.modeTexts}>
                    <h2 className={`cnHeadlineMsStrong ${s.modeTitle}`}>{t('modeSimultaneousTitle')}</h2>
                    <p className={`cnBodyS ${s.modeDesc}`}>
                      {t('modeSimultaneousLine1')}
                      <br />
                      {t('modeSimultaneousLine2')}
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>

        <section className={s.history} aria-labelledby="translation-history-heading-input">
          <h2 id="translation-history-heading-input" className={`cnHeadlineXsStrong ${s.historyTitle}`}>
            {t('historyTitle')}
          </h2>

          <ul className={s.historyList}>
            <li className={s.historyCard}>
              <div className={s.historyBody}>
                <p className={`cnHeadlineMs ${s.historyItemTitle}`}>{t('historyItem1Title')}</p>
                <p className={`enBodyM ${s.historyItemSummary}`}>{t('historyItem1Summary')}</p>
              </div>
              <div className={s.historyMeta}>
                <time className={`cnBodyS ${s.historyDate}`} dateTime={t('historyItem1Date')}>
                  {t('historyItem1Date')}
                </time>
                <div className={s.historyTags}>
                  <span className={`cnBodyS ${s.tag}`}>{t('historyTagSimultaneous')}</span>
                  <span className={`cnBodyS ${s.tag}`}>{t('historyDuration1')}</span>
                </div>
              </div>
            </li>
            <li className={s.historyCard}>
              <div className={s.historyBody}>
                <p className={`cnHeadlineMs ${s.historyItemTitle}`}>{t('historyItem2Title')}</p>
                <p className={`enBodyM ${s.historyItemSummary}`}>{t('historyItem2Summary')}</p>
              </div>
              <div className={s.historyMeta}>
                <time className={`cnBodyS ${s.historyDate}`} dateTime={t('historyItem2Date')}>
                  {t('historyItem2Date')}
                </time>
                <div className={s.historyTags}>
                  <span className={`cnBodyS ${s.tag}`}>{t('historyTagFaceToFace')}</span>
                  <span className={`cnBodyS ${s.tag}`}>{t('historyDuration2')}</span>
                </div>
              </div>
            </li>
          </ul>
        </section>
      </div>

      <div className={s.keyboardStub} aria-hidden>
        <img src={`${ASSET_INPUT}/keyboard-placeholder.jpg`} alt="" className={s.keyboardImg} />
      </div>
    </div>
  );
}

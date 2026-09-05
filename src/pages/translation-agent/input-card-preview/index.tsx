import React from 'react';
import { useTranslation } from 'react-i18next';
import showHojoMessage from '@/components/ui/HojoMessage';
import {
  PaIconLanguageChevron,
  PaIconLanguageDirectionArrow,
  PaIconUndoSend,
  PaIconMicrophone,
  PaIconVoiceInput,
} from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitleInputCard', { ns: 'translation-agent-home' }),
  };
}

export default function TranslationAgentInputCardPreviewPage() {
  const { t } = useTranslation('translation-agent-home');

  const handleConfirmFaceToFace = () => {
    showHojoMessage({ content: t('confirmLangToast'), showIcon: false });
  };

  const handleConfirmSimultaneous = () => {
    showHojoMessage({ content: t('confirmLangToast'), showIcon: false });
  };

  return (
    <div className={s.page} data-theme="light">
      <div className={s.stack}>
        <article className={s.card} aria-label={t('confirmLangCardTitle')}>
          <div className={s.content}>
            <div className={s.headerBlock}>
              <h2 className={`cnHeadlineXxsStrong ${s.cardTitle}`}>{t('confirmLangCardTitle')}</h2>

              <div className={s.langPanel}>
                <div className={s.langRow}>
                  <div className={s.langCell}>
                    <div className={s.langColumn}>
                      <span className={`cnBodyMTight ${s.roleLabel}`}>{t('confirmLangLabelSelf')}</span>
                      <div className={s.langValueRow}>
                        <span className={`cnHeadlineCustom ${s.langValue}`}>{t('langSource')}</span>
                        <PaIconLanguageChevron className={s.langChevron} />
                      </div>
                    </div>
                  </div>

                  <button type="button" className={s.swapBtn} aria-label={t('langSwapAria')}>
                    <PaIconUndoSend className={s.swapIcon} />
                  </button>

                  <div className={s.langCell}>
                    <div className={s.langColumn}>
                      <span className={`cnBodyMTight ${s.roleLabel}`}>{t('confirmLangLabelOther')}</span>
                      <div className={s.langValueRow}>
                        <span className={`cnHeadlineCustom ${s.langValue}`}>{t('langTarget')}</span>
                        <PaIconLanguageChevron className={s.langChevron} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={s.cardFooter}>
              <div className={s.featureRow}>
                <PaIconMicrophone size={24} className={s.modeIcon} />
                <span className={`cnBodyMTight ${s.featureLabel}`}>{t('modeFaceToFaceTitle')}</span>
              </div>
              <button
                type="button"
                className={`cnAiHeadlineXxs ${s.confirmBtn}`}
                onClick={handleConfirmFaceToFace}
              >
                {t('confirmLangButton')}
              </button>
            </div>
          </div>
        </article>

        <article className={s.card} aria-label={t('confirmSimultaneousLangCardTitle')}>
          <div className={s.content}>
            <div className={s.headerBlock}>
              <h2 className={`cnHeadlineXxsStrong ${s.cardTitle}`}>{t('confirmSimultaneousLangCardTitle')}</h2>

              <div className={`${s.langPanel} ${s.langPanelSimultaneous}`}>
                <div className={s.langRowSimultaneous}>
                  <div className={s.langColumnSolo}>
                    <div className={s.langValueRow}>
                      <span className={`cnHeadlineCustom ${s.langValue}`}>{t('langSource')}</span>
                      <PaIconLanguageChevron className={s.langChevron} />
                    </div>
                  </div>

                  <button type="button" className={s.swapBtn} aria-label={t('langSwapAria')}>
                    <PaIconLanguageDirectionArrow className={s.swapIcon} />
                  </button>

                  <div className={s.langColumnSolo}>
                    <div className={s.langValueRow}>
                      <span className={`cnHeadlineCustom ${s.langValue}`}>{t('langTarget')}</span>
                      <PaIconLanguageChevron className={s.langChevron} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={s.cardFooter}>
              <div className={s.featureRow}>
                <PaIconVoiceInput size={24} className={s.modeIcon} />
                <span className={`cnBodyMTight ${s.featureLabel}`}>{t('modeSimultaneousTitle')}</span>
              </div>
              <button
                type="button"
                className={`cnAiHeadlineXxs ${s.confirmBtn}`}
                onClick={handleConfirmSimultaneous}
              >
                {t('confirmLangButton')}
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}

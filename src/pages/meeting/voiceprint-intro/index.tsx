import React from 'react';
import { useTranslation } from 'react-i18next';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import MeetingNav from '@/components/feature/MeetingNav';
import HojoPopup from '@/components/ui/HojoPopup';
import { PaIconAgreementCheck, PaIconMore, PaIconPlay, PaIconMicrophone } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { voiceprintPopupSheetContainerStyle } from '../voiceprint-popup-container-style';
import { VoiceprintQuoteCard } from '../voiceprint-quote-card';
import { VoiceprintSheetPrimaryButton } from '../voiceprint-sheet-primary-button';
import styles from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('voiceprintFlow.intro.pageTitle', { ns: 'meeting-record-voiceprint-tip' }),
  };
}

export default function VoiceprintIntroPage() {
  const { t } = useTranslation('meeting-record-voiceprint-tip');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [localPopupMount, setLocalPopupMount] = React.useState<HTMLDivElement | null>(null);
  const popupContainer = workbenchPopupMount ?? localPopupMount;
  const handleClose = () => window.history.back?.();

  return (
    <div ref={workbenchPopupMount ? undefined : setLocalPopupMount} className={styles.pageRoot}>
      <div className={styles.pageBody}>
        <section className={styles.heroSection}>
          <img src="/assets/meeting-record/meeting-hero.png" alt="" aria-hidden="true" className={styles.heroBackground} />
          <MeetingNav
            onBack={() => window.history.back?.()}
            backLabel={t('accessibility.back')}
            rightContent={
              <button type="button" className={styles.navActionButton} aria-label={t('accessibility.more')}>
                <PaIconMore size={20} className={styles.moreIcon} />
              </button>
          }
          />
          <div className={styles.titleRow}>
            <img src="/assets/meeting-record/agent-meet-32.svg" alt="" aria-hidden="true" className={styles.titleIcon} />
            <h1 className={styles.pageTitle}>{t('pageTitle')}</h1>
          </div>
          <div className={styles.actionRow}>
            <button type="button" className={styles.actionCard}>
              <img src="/assets/meeting-record/action-record-32.svg" alt="" aria-hidden="true" className={styles.actionIcon} />
              <span className={styles.actionLabel}>{t('actions.record')}</span>
            </button>
            <button type="button" className={styles.actionCard}>
              <img src="/assets/meeting-record/action-upload-32.svg" alt="" aria-hidden="true" className={styles.actionIcon} />
              <span className={styles.actionLabel}>{t('actions.upload')}</span>
            </button>
          </div>
        </section>

        <section className={styles.listSection}>
          <div className={styles.voiceprintTip} aria-hidden="true">
            <img src="/assets/meeting-record/tip-banner-bg.svg" alt="" className={styles.tipBackground} />
            <span className={styles.voiceprintTipText}>{t('voiceprintTip.text')}</span>
            <span className={styles.voiceprintTipAction}>
              <span className={styles.voiceprintTipActionText}>{t('voiceprintTip.action')}</span>
              <PaIconPlay className={styles.tipArrowIcon} />
            </span>
          </div>
        </section>
      </div>

      {popupContainer ? (
        <HojoPopup
          visible
          fullWidth
          showHeader={false}
          showButton
          sheetNaturalHeight
          onClose={handleClose}
          getContainer={() => popupContainer}
          className={styles.voiceprintPopup}
          containerStyle={voiceprintPopupSheetContainerStyle()}
        >
          <div className={styles.sheetContent}>
            <div className={styles.sheetTop}>
              <div className={styles.headerBlock}>
                <h2 className={styles.sheetTitle}>{t('voiceprintFlow.intro.title')}</h2>
                <p className={styles.sheetDesc}>{t('voiceprintFlow.intro.desc')}</p>
              </div>

              <VoiceprintQuoteCard>
                <p className={styles.noticeTitle}>{t('voiceprintFlow.intro.noticeTitle')}</p>
                <ol className={styles.noticeList}>
                  <li>{t('voiceprintFlow.intro.notice1')}</li>
                  <li>{t('voiceprintFlow.intro.notice2')}</li>
                  <li>{t('voiceprintFlow.intro.notice3')}</li>
                </ol>
              </VoiceprintQuoteCard>
            </div>

            <div className={styles.footer}>
              <div className={styles.agreementRow}>
                <PaIconAgreementCheck className={styles.checkIcon} />
                <span className={styles.agreementText}>
                  <span className={styles.agreementPrefix}>{t('voiceprintFlow.common.agreementPrefix')}</span>
                  <span className={styles.agreementLink}>{t('voiceprintFlow.common.agreementLink')}</span>
                </span>
              </div>

              <VoiceprintSheetPrimaryButton variant="default" className={styles.primaryButton}>
                <span className={styles.primaryInner}>
                  <PaIconMicrophone className={styles.primaryMicWhite} />
                  <span>{t('voiceprintFlow.intro.primary')}</span>
                </span>
              </VoiceprintSheetPrimaryButton>
            </div>
          </div>
        </HojoPopup>
      ) : null}
    </div>
  );
}

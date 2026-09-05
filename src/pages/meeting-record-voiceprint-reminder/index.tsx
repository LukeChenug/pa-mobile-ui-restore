import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import showHojoMessage from '@/components/ui/HojoMessage';
import MeetingNav from '@/components/feature/MeetingNav';
import { PaIconAgreementCheck, PaIconMore, PaIconPlay, PaIconMicrophone } from '@/components/ui/pa-icons';
import HojoPopup from '@/components/ui/HojoPopup';
import i18n from '@/i18n/i18next-config';
import { voiceprintPopupSheetContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import { VoiceprintSheetPrimaryButton } from '@/pages/meeting/voiceprint-sheet-primary-button';
import styles from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('previewTitle', { ns: 'meeting-record-voiceprint-reminder' }),
  };
}

export default function MeetingRecordVoiceprintReminderPage() {
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [localPopupMount, setLocalPopupMount] = useState<HTMLDivElement | null>(null);
  const popupContainer = workbenchPopupMount ?? localPopupMount;
  const { t } = useTranslation('meeting-record-voiceprint-reminder');
  const { t: tv } = useTranslation('meeting-record-voiceprint-tip');

  const records = useMemo(
    () => [
      {
        title: tv('records.internalShare.title'),
        description: tv('records.internalShare.description'),
        time: tv('records.internalShare.time'),
        duration: tv('records.internalShare.duration'),
      },
      {
        title: tv('records.weeklySync.title'),
        description: tv('records.weeklySync.description'),
        time: tv('records.weeklySync.time'),
        duration: tv('records.weeklySync.duration'),
      },
      {
        title: tv('records.marketReview.title'),
        description: tv('records.marketReview.description'),
        time: tv('records.marketReview.time'),
        duration: tv('records.marketReview.duration'),
      },
    ],
    [tv],
  );

  const handleBack = () => window.history.back?.();
  const handleClose = () => window.history.back?.();

  const handleAction = (messageKey: 'record' | 'upload' | 'more' | 'voiceprint') => {
    showHojoMessage({ content: tv(`messages.${messageKey}`), showIcon: false });
  };

  const openAgreement = useCallback(() => {
    showHojoMessage({ content: t('messages.openAgreement'), showIcon: false });
  }, [t]);

  const handleRerecord = useCallback(() => {
    showHojoMessage({ content: t('messages.rerecord'), showIcon: false });
  }, [t]);

  const handleUseDirect = useCallback(() => {
    showHojoMessage({ content: t('messages.useDirect'), showIcon: false });
  }, [t]);

  return (
    <div ref={workbenchPopupMount ? undefined : setLocalPopupMount} className={styles.pageRoot}>
      <div className={styles.pageBody}>
        <section className={styles.heroSection}>
          <img src="/assets/meeting-record/meeting-hero.png" alt="" aria-hidden="true" className={styles.heroBackground} />
          <MeetingNav
            onBack={handleBack}
            backLabel={tv('accessibility.back')}
            rightContent={
              <button
                type="button"
                className={styles.navActionButton}
                onClick={() => handleAction('more')}
                aria-label={tv('accessibility.more')}
              >
                <PaIconMore size={20} className={styles.moreIcon} />
              </button>
            }
          />
          <div className={styles.titleRow}>
            <img src="/assets/meeting-record/agent-meet-32.svg" alt="" aria-hidden="true" className={styles.titleIcon} />
            <h1 className={styles.pageTitle}>{tv('pageTitle')}</h1>
          </div>
          <div className={styles.actionRow}>
            <button type="button" className={styles.actionCard} onClick={() => handleAction('record')}>
              <img src="/assets/meeting-record/action-record-32.svg" alt="" aria-hidden="true" className={styles.actionIcon} />
              <span className={styles.actionLabel}>{tv('actions.record')}</span>
            </button>
            <button type="button" className={styles.actionCard} onClick={() => handleAction('upload')}>
              <img src="/assets/meeting-record/action-upload-32.svg" alt="" aria-hidden="true" className={styles.actionIcon} />
              <span className={styles.actionLabel}>{tv('actions.upload')}</span>
            </button>
          </div>
        </section>

        <section className={styles.listSection}>
          <button type="button" className={styles.voiceprintTip} onClick={() => handleAction('voiceprint')}>
            <img src="/assets/meeting-record/tip-banner-bg.svg" alt="" aria-hidden="true" className={styles.tipBackground} />
            <span className={styles.voiceprintTipText}>{tv('voiceprintTip.text')}</span>
            <span className={styles.voiceprintTipAction}>
              <span className={styles.voiceprintTipActionText}>{tv('voiceprintTip.action')}</span>
              <PaIconPlay className={styles.tipArrowIcon} />
            </span>
          </button>

          <div className={styles.recordList}>
            {records.map((record) => (
              <article key={record.title} className={styles.recordCard}>
                <div className={styles.recordContent}>
                  <h2 className={styles.recordTitle}>{record.title}</h2>
                  <p className={styles.recordDescription}>{record.description}</p>
                </div>
                <div className={styles.recordMeta}>
                  <span className={styles.recordTime}>{record.time}</span>
                  <span className={styles.durationBadge}>{record.duration}</span>
                </div>
              </article>
            ))}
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
          maskStyle={{ background: 'rgba(0, 0, 0, 0.5)' }}
          containerStyle={voiceprintPopupSheetContainerStyle()}
        >
          {/* 与 voiceprint-intro 相同：sheetContent → sheetTop + footer */}
          <div className={styles.sheetContent}>
            <div className={styles.sheetTop}>
              <div className={styles.reminderLead}>
                <div className={styles.sheetMic} aria-hidden="true">
                  <img src="/assets/meeting-record-voiceprint-reminder/mic-body.svg" alt="" className={styles.micBody} />
                  <img src="/assets/meeting-record-voiceprint-reminder/mic-inner.svg" alt="" className={styles.micInner} />
                </div>
                <div className={styles.headerBlock}>
                  <h2 className={styles.sheetTitle}>
                    <span className={`cnHeadlineCustom ${styles.sheetTitleLine}`}>{t('sheet.titleLine1')}</span>
                    {t('sheet.titleLine2').trim() ? (
                      <span className={`cnHeadlineCustom ${styles.sheetTitleLine}`}>{t('sheet.titleLine2')}</span>
                    ) : null}
                  </h2>
                  <p className={`cnBodyMTight ${styles.sheetDesc}`}>{t('sheet.subtitle')}</p>
                </div>
              </div>
            </div>

            <div className={styles.footer}>
              <div className={styles.agreementRow}>
                <PaIconAgreementCheck className={styles.checkIcon} />
                <span className={styles.agreementText}>
                  <span className={`cnBodyS ${styles.agreementPrefix}`}>{t('sheet.agreementPrefix')}</span>
                  <button type="button" className={`cnBodyS ${styles.agreementLink}`} onClick={openAgreement}>
                    {t('sheet.agreementLink')}
                  </button>
                </span>
              </div>

              <div className={styles.sheetActions}>
                <button type="button" className={styles.rerecordBtn} onClick={handleRerecord}>
                  <PaIconMicrophone className={styles.rerecordIcon} />
                  <span className={`cnBodyM ${styles.rerecordLabel}`}>{t('sheet.rerecord')}</span>
                </button>
                <VoiceprintSheetPrimaryButton variant="default" className={styles.useDirectBtn} onClick={handleUseDirect}>
                  {t('sheet.useDirect')}
                </VoiceprintSheetPrimaryButton>
              </div>
            </div>
          </div>
        </HojoPopup>
      ) : null}
    </div>
  );
}

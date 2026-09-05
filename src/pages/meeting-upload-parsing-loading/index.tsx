import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import showHojoMessage from '@/components/ui/HojoMessage';
import MeetingNav from '@/components/feature/MeetingNav';
import { PaIconMore, PaIconPlay, PaIconQueueDone, PaIconQueueLoading } from '@/components/ui/pa-icons';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import HojoPopup from '@/components/ui/HojoPopup';
import i18n from '@/i18n/i18next-config';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import s from './index.module.less';

type QueueVariant = 'loading' | 'done';

const QUEUE_ROW_KEYS = ['item1', 'item2', 'item3', 'item4'] as const;

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'meeting-upload-parsing-loading' }),
  };
}

export default function MeetingUploadParsingLoadingPage() {
  const { t } = useTranslation('meeting-upload-parsing-loading');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [localPopupMount, setLocalPopupMount] = useState<HTMLDivElement | null>(null);
  const popupContainer = workbenchPopupMount ?? localPopupMount;
  const [sheetOpen, setSheetOpen] = useState(true);

  const recordLabel = t('actions.record');
  const uploadLabel = t('actions.upload');

  const records = useMemo(
    () => [
      {
        title: t('records.internalShare.title'),
        description: t('records.internalShare.description'),
        time: t('records.internalShare.time'),
        duration: t('records.internalShare.duration'),
      },
      {
        title: t('records.weeklySync.title'),
        description: t('records.weeklySync.description'),
        time: t('records.weeklySync.time'),
        duration: t('records.weeklySync.duration'),
      },
      {
        title: t('records.marketReview.title'),
        description: t('records.marketReview.description'),
        time: t('records.marketReview.time'),
        duration: t('records.marketReview.duration'),
      },
    ],
    [t],
  );

  const queueRows = useMemo(
    () =>
      QUEUE_ROW_KEYS.map((key, index) => ({
        key,
        title: t(`queue.${key}.title`),
        subtitle: t(`queue.${key}.subtitle`),
        variant: (index === QUEUE_ROW_KEYS.length - 1 ? 'done' : 'loading') as QueueVariant,
      })),
    [t],
  );

  const handleBack = () => {
    window.history.back?.();
  };

  const handleAction = (messageKey: 'record' | 'upload' | 'more' | 'voiceprint') => {
    showHojoMessage({ content: t(`messages.${messageKey}`), showIcon: false });
  };

  const closeSheet = useCallback(() => {
    setSheetOpen(false);
    showHojoMessage({ content: t('messages.collapse'), showIcon: false });
  }, [t]);

  const renderActionLabel = (label: string, key: 'record' | 'upload') => {
    const multilineValue = t(`actionMultiline.${key}`, { returnObjects: true, defaultValue: [] as string[] });
    const lines = Array.isArray(multilineValue) ? multilineValue : [];

    if (lines.length !== 2) return label;
    return (
      <span className={s.actionLabelMultiline}>
        <span>{lines[0]}</span>
        <span>{lines[1]}</span>
      </span>
    );
  };

  return (
    <div className={s.container} ref={workbenchPopupMount ? undefined : setLocalPopupMount}>
      <section className={s.heroSection}>
        <img
          src="/assets/meeting-record/meeting-hero.png"
          alt=""
          aria-hidden="true"
          className={s.heroBackground}
        />

        <MeetingNav
          onBack={handleBack}
          backLabel={t('accessibility.back')}
          rightContent={
            <button
              type="button"
              className={s.navActionButton}
              onClick={() => handleAction('more')}
              aria-label={t('accessibility.more')}
            >
              <PaIconMore size={20} className={s.moreIcon} />
            </button>
          }
        />

        <div className={s.titleRow}>
          <img src="/assets/meeting-record/agent-meet-32.svg" alt="" aria-hidden="true" className={s.titleIcon} />
          <h1 className={`cnDisplayXxsStrong ${s.pageTitle}`}>{t('pageTitle')}</h1>
        </div>

        <div className={s.actionRow}>
          <button type="button" className={s.actionCard} onClick={() => handleAction('record')}>
            <img src="/assets/meeting-record/action-record-32.svg" alt="" aria-hidden="true" className={s.actionIcon} />
            <span className={s.actionLabel}>{renderActionLabel(recordLabel, 'record')}</span>
          </button>

          <button type="button" className={s.actionCard} onClick={() => handleAction('upload')}>
            <img src="/assets/meeting-record/action-upload-32.svg" alt="" aria-hidden="true" className={s.actionIcon} />
            <span className={s.actionLabel}>{renderActionLabel(uploadLabel, 'upload')}</span>
          </button>
        </div>
      </section>

      <section className={s.listSection}>
        <button type="button" className={s.voiceprintTip} onClick={() => handleAction('voiceprint')}>
          <img src="/assets/meeting-record/tip-banner-bg.svg" alt="" aria-hidden="true" className={s.tipBackground} />
          <span className={`cnBodyS ${s.voiceprintTipGradient}`}>{t('voiceprintTip.text')}</span>
          <span className={s.voiceprintTipAction}>
            <span className={`cnBodyS ${s.voiceprintTipActionText}`}>{t('voiceprintTip.action')}</span>
            <PaIconPlay className={s.tipArrowIcon} />
          </span>
        </button>

        <div className={s.recordList}>
          {records.map((record) => (
            <HojoMobileCard key={record.title} as="article" maxWidth="full">
              <div className={s.recordContent}>
                <h2 className={`cnHeadlineMsStrong ${s.recordTitle}`}>{record.title}</h2>
                <p className={`cnBodyM ${s.recordDescription}`}>{record.description}</p>
              </div>

              <div className={s.recordMeta}>
                <span className={`cnHeadlineXxsStrong ${s.recordTime}`}>{record.time}</span>
                <span className={`cnBodyS ${s.durationBadge}`}>{record.duration}</span>
              </div>
            </HojoMobileCard>
          ))}
        </div>
      </section>

      {popupContainer ? (
        <HojoPopup
          visible={sheetOpen}
          fullWidth
          showHeader={false}
          sheetNaturalHeight
          onClose={closeSheet}
          getContainer={() => popupContainer}
          containerStyle={workbenchSheetPopupContainerStyle()}
        >
          <div className={s.sheetPanel} role="dialog" aria-modal="true" aria-label={t('queue.sheetAria')}>
            <header className={s.sheetHeader}>
              <button type="button" className={`cnBodyL ${s.collapseBtn}`} onClick={closeSheet} aria-label={t('queue.collapseAria')}>
                {t('queue.collapse')}
              </button>
            </header>

            <div className={s.queueList}>
              {queueRows.map((row) => (
                <div key={row.key} className={s.queueRow}>
                  <div className={s.queueTexts}>
                    <p className={`cnHeadlineMs ${s.queueTitle}`}>{row.title}</p>
                    <p className={`cnBodyS ${s.queueSubtitle}`}>{row.subtitle}</p>
                  </div>
                  {row.variant === 'loading' ? (
                    <PaIconQueueLoading className={s.queueSpinner} />
                  ) : (
                    <PaIconQueueDone className={s.queueDone} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </HojoPopup>
      ) : null}
    </div>
  );
}

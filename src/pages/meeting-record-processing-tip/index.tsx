import React from 'react';
import { useTranslation } from 'react-i18next';
import showHojoMessage from '@/components/ui/HojoMessage';
import MeetingNav from '@/components/feature/MeetingNav';
import { PaIconMore, PaIconPlay, PaIconProcessingTip } from '@/components/ui/pa-icons';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'meeting-record-processing-tip' }),
  };
}

export default function MeetingRecordProcessingTipPage() {
  const { t } = useTranslation('meeting-record-processing-tip');
  const recordLabel = t('actions.record');
  const uploadLabel = t('actions.upload');
  const records = [
    {
      title: t('records.internalShare.title'),
      description: t('records.internalShare.description'),
      time: t('records.internalShare.time'),
      duration: t('records.internalShare.duration'),
      highlighted: true,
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
  ];

  const handleBack = () => {
    window.history.back?.();
  };

  const handleAction = (messageKey: 'record' | 'upload' | 'more' | 'processing') => {
    showHojoMessage({ content: t(`messages.${messageKey}`), showIcon: false });
  };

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
    <div className={s.container}>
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
        <button type="button" className={s.processingTip} onClick={() => handleAction('processing')}>
          <img src="/assets/meeting-record/tip-banner-bg.svg" alt="" aria-hidden="true" className={s.tipBackground} />
          <span className={s.processingLead}>
            <PaIconProcessingTip className={s.processingIcon} />
            <span className={`cnBodyS ${s.processingText}`}>{t('processingTip.text')}</span>
          </span>
          <span className={s.processingAction}>
            <span className={`cnBodyS ${s.processingActionText}`}>{t('processingTip.action')}</span>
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
                {record.highlighted ? (
                  <span className={s.highlightedTime}>
                    <span className={s.highlightDot} aria-hidden="true" />
                    <span className={`cnHeadlineXxsStrong ${s.highlightedTimeText}`}>{record.time}</span>
                  </span>
                ) : (
                  <span className={`cnHeadlineXxsStrong ${s.recordTime}`}>{record.time}</span>
                )}
                <span className={`cnBodyS ${s.durationBadge}`}>{record.duration}</span>
              </div>
            </HojoMobileCard>
          ))}
        </div>
      </section>
    </div>
  );
}

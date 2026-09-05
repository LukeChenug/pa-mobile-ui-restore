import React from 'react';
import { useTranslation } from 'react-i18next';
import showHojoMessage from '@/components/ui/HojoMessage';
import HojoEmptyContent, { HOJO_EMPTY_NO_TRANSCRIPT_SVG } from '@/components/ui/HojoEmptyContent';
import MeetingNav from '@/components/feature/MeetingNav';
import { PaIconMore } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'meeting-record-empty' }),
  };
}

export default function MeetingRecordEmptyPage() {
  const { t } = useTranslation('meeting-record-empty');
  const { t: tEmpty } = useTranslation('custom-empty-content');
  const recordLabel = t('actions.record');
  const uploadLabel = t('actions.upload');

  const handleBack = () => {
    window.history.back?.();
  };

  const handleAction = (messageKey: 'record' | 'upload' | 'more') => {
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
    <div className={`${s.container} ${s.fixedViewportContainer}`}>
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

      <section className={s.emptySection} aria-label={tEmpty('noTranscriptTitle')}>
        <HojoEmptyContent
          svgSrc={HOJO_EMPTY_NO_TRANSCRIPT_SVG}
          title={tEmpty('noTranscriptTitle')}
          verticalAlign="fromTop"
          fromTopInset={100}
        />
      </section>
    </div>
  );
}

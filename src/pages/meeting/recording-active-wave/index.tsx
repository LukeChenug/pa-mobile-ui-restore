import React from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import i18n from '@/i18n/i18next-config';
import { PaIconNavBack, PaIconMicrophone } from '@/components/ui/pa-icons';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('recordingActiveWave.previewTitle', { ns: 'meeting-record' }),
  };
}

const RecordingActiveWavePage: React.FC = () => {
  const { t } = useTranslation('meeting-record');

  const bookmarkIcon = '/assets/meeting-record/bookmark-icon.svg';
  const waveformStatic = '/assets/meeting-record/recording-active-waveform-static.svg';

  const handleBack = () => {
    history?.back();
  };

  return (
    <div className={s.container}>
      <section className={s.contentCard}>
        <header className={s.header}>
          <button type="button" className={s.closeButton} onClick={handleBack} aria-label={t('accessibility.back')}>
            <PaIconNavBack className={s.closeIconTop} />
          </button>
          <div className={`cnHeadlineMsStrong ${s.headerTitle}`}>{t('recordingActiveWave.navTime')}</div>
          <button type="button" className={`cnHeadlineMs ${s.saveButton}`}>
            {t('recordingActiveWave.save')}
          </button>
        </header>

        <div className={s.transcriptScroll}>
          <div className={s.transcriptList}>
            <article className={s.transcriptBlock}>
              <p className={`cnBodyMTight ${s.blockTime}`}>{t('recordingActiveWave.firstTimestamp')}</p>
              <p className={`enBodyL ${s.blockBody}`}>{t('originalDrafting.firstParagraph')}</p>
            </article>

            <div className={s.divider} />

            <article className={s.transcriptBlock}>
              <p className={`cnBodyMTight ${s.blockTime}`}>{t('recordingActiveWave.secondTimestamp')}</p>
              <p className={`enBodyL ${s.blockBody} ${s.highlightText}`}>{t('originalDrafting.secondParagraph')}</p>
            </article>
          </div>
        </div>
      </section>

      <section className={s.bottomPanel}>
        <div className={s.bottomInner}>
          <div className={s.waveSection}>
            <img
              src={waveformStatic}
              alt=""
              aria-hidden="true"
              className={s.waveStatic}
            />
            <p className={`cnBodyS ${s.totalDuration}`}>{t('recordingActiveWave.totalDuration')}</p>
          </div>

          <div className={s.controlsRow}>
            <button type="button" className={s.bookmarkButton} aria-label={t('originalDrafting.controls.bookmark')}>
              <img src={bookmarkIcon} alt="" aria-hidden="true" />
            </button>

            <button type="button" className={s.recordButton} aria-label={t('recordingActiveWave.pauseRecordingAria')}>
              <PaIconMicrophone className={s.micIcon} />
              <span className={`cnBodyMTight ${s.recordText}`}>{t('recordingActiveWave.tapToPause')}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RecordingActiveWavePage;

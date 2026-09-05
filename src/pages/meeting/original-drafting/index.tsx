import React from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import MeetingNav from '@/components/feature/MeetingNav';
import {
  PaIconJumpPlay,
  PaIconMore,
  PaIconEdit,
  PaIconPlay,
  PaIconSeekBackward,
  PaIconSeekForward,
  PaIconShare,
} from '@/components/ui/pa-icons';
import s from './index.module.less';

const OriginalDraftingPage: React.FC = () => {
  const { t } = useTranslation('meeting-record');

  const speakerAvatar = '/assets/meeting-record/speaker-avatar.png';
  const pendingAvatar = '/assets/meeting-record/pending-speaker-avatar-complete.svg';
  const waveTrack = '/assets/meeting-record/wave-track.svg';
  const waveProgress = '/assets/meeting-record/wave-progress.svg';
  const waveMarkerStart = '/assets/meeting-record/wave-marker-start.svg';
  const waveMarker = '/assets/meeting-record/wave-marker.svg';
  const bookmarkIcon = '/assets/meeting-record/bookmark-icon.svg';

  const handleBack = () => {
    history?.back();
  };

  return (
    <div className={s.container}>
      <section className={s.topPanel} data-node-id="2215:1470">
        <MeetingNav
          onBack={handleBack}
          backLabel={t('accessibility.back')}
          tone="dark"
          topOffset={14}
          buttonSize={24}
          horizontalPadding={20}
          rightContent={
            <div className={s.navActions}>
              <button type="button" className={s.iconButton} aria-label={t('accessibility.share')}>
                <PaIconShare className={s.shareIcon} />
              </button>
              <button type="button" className={s.iconButton} aria-label={t('accessibility.more')}>
                <PaIconMore className={s.moreIcon} />
              </button>
            </div>
          }
        />

        <div className={s.headerMeta}>
          <p className={s.meetingTitle}>{t('originalDrafting.meetingTitle')}</p>
          <p className={s.metaLine}>{t('originalDrafting.meetingTime')}</p>
          <p className={s.metaLine}>{t('originalDrafting.attendees')}</p>
        </div>

        <div className={s.playerBlock}>
          <div className={s.waveWrap}>
            <img src={waveTrack} alt="" aria-hidden="true" className={s.waveTrack} />
            <img src={waveProgress} alt="" aria-hidden="true" className={s.waveProgress} />
            <img src={waveMarkerStart} alt="" aria-hidden="true" className={s.markerStart} />
            <img src={waveMarker} alt="" aria-hidden="true" className={s.markerOne} />
            <img src={waveMarker} alt="" aria-hidden="true" className={s.markerTwo} />
          </div>
          <div className={s.progressRow}>
            <span className={s.progressText}>{t('originalDrafting.progress')}</span>
            <button type="button" className={s.speedPill}>
              {t('originalDrafting.speed')}
            </button>
          </div>
          <div className={s.controlsRow}>
            <button type="button" className={s.roundGhostButton} aria-label={t('originalDrafting.controls.bookmark')}>
              <img src={bookmarkIcon} alt="" aria-hidden="true" />
            </button>
            <div className={s.controlGroup}>
              <button type="button" className={s.squareGhostButton} aria-label={t('originalDrafting.controls.backward')}>
                <PaIconSeekBackward className={s.seekIcon} />
              </button>
              <button type="button" className={`${s.squareGhostButton} ${s.mainControl}`} aria-label={t('originalDrafting.controls.pause')}>
                <PaIconPlay className={s.playIcon} />
              </button>
              <button type="button" className={s.squareGhostButton} aria-label={t('originalDrafting.controls.forward')}>
                <PaIconSeekForward className={s.seekIcon} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className={s.sheet} data-node-id="2215:1620">
        <div className={s.tabs}>
          <button type="button" className={`${s.tabItem} ${s.tabActive}`}>
            {t('originalDrafting.tabs.transcription')}
          </button>
          <button type="button" className={s.tabItem}>
            {t('originalDrafting.tabs.minutes')}
          </button>
          <button type="button" className={s.tabItem}>
            {t('originalDrafting.tabs.aiInsights')}
          </button>
          <button type="button" className={s.tabItem}>
            {t('originalDrafting.tabs.knowledge')}
          </button>
        </div>

        <div className={s.transcriptList}>
          <article className={s.transcriptItem}>
            <header className={s.itemHeader}>
              <div className={s.speaker}>
                <img src={speakerAvatar} alt="" aria-hidden="true" className={s.avatar} />
                <span className={s.speakerName}>{t('originalDrafting.speaker')}</span>
                <PaIconEdit className={s.inlineIcon} />
              </div>
              <div className={s.timeAndAction}>
                <span className={s.timestamp}>{t('originalDrafting.firstTimestamp')}</span>
                <PaIconJumpPlay className={s.inlineIcon} />
              </div>
            </header>
            <p className={s.itemBody}>{t('originalDrafting.firstParagraph')}</p>
          </article>

          <div className={s.divider} />

          <article className={s.transcriptItem}>
            <header className={s.itemHeader}>
              <div className={s.speaker}>
                <img src={pendingAvatar} alt="" aria-hidden="true" className={s.pendingAvatarIcon} />
                <span className={s.speakerName}>{t('originalDrafting.pendingSpeaker')}</span>
                <PaIconEdit className={s.inlineIcon} />
              </div>
              <div className={s.timeAndAction}>
                <span className={s.timestamp}>{t('originalDrafting.secondTimestamp')}</span>
                <PaIconJumpPlay className={s.inlineIcon} />
              </div>
            </header>
            <p className={`${s.itemBody} ${s.highlightText}`}>{t('originalDrafting.secondParagraph')}</p>
          </article>
        </div>
      </section>
    </div>
  );
};

export default OriginalDraftingPage;

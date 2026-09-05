import React, { useCallback, useId, useMemo, useState } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import CheckOutlined from '@ant-design/icons/CheckOutlined';
import CloseOutlined from '@ant-design/icons/CloseOutlined';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoPopup from '@/components/ui/HojoPopup';
import i18n from '@/i18n/i18next-config';
import {
  PaIconJumpPlay,
  PaIconMore,
  PaIconEdit,
  PaIconPlay,
  PaIconSeekBackward,
  PaIconSeekForward,
  PaIconShare,
} from '@/components/ui/pa-icons';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import s from './index.module.less';

const SPEED_IDS = ['2', '1.75', '1.25', '1', '0.75'] as const;
export type PlaybackSpeedId = (typeof SPEED_IDS)[number];

function formatSpeedLabel(id: PlaybackSpeedId): string {
  return `${id}x`;
}

export function pageConfig() {
  return {
    title: i18n.t('playbackSpeed.previewTitle', { ns: 'meeting-record' }),
  };
}

const MeetingRecordPlaybackSpeedPage: React.FC = () => {
  const sheetTitleId = useId().replace(/:/g, '');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [localPopupMount, setLocalPopupMount] = useState<HTMLDivElement | null>(null);
  const popupContainer = workbenchPopupMount ?? localPopupMount;
  const { t } = useTranslation('meeting-record');

  const speakerAvatar = '/assets/meeting-record/speaker-avatar.png';
  const pendingAvatar = '/assets/meeting-record/pending-speaker-avatar-complete.svg';
  const waveTrack = '/assets/meeting-record/wave-track.svg';
  const waveProgress = '/assets/meeting-record/wave-progress.svg';
  const waveMarkerStart = '/assets/meeting-record/wave-marker-start.svg';
  const waveMarker = '/assets/meeting-record/wave-marker.svg';
  const bookmarkIcon = '/assets/meeting-record/bookmark-icon.svg';

  const [sheetOpen, setSheetOpen] = useState(true);
  const [appliedSpeed, setAppliedSpeed] = useState<PlaybackSpeedId>('2');
  const [draftSpeed, setDraftSpeed] = useState<PlaybackSpeedId>('2');

  const handleBack = () => {
    history?.back();
  };

  const openSheet = useCallback(() => {
    setDraftSpeed(appliedSpeed);
    setSheetOpen(true);
  }, [appliedSpeed]);

  const closeSheet = useCallback(() => {
    setSheetOpen(false);
  }, []);

  const handleSaveSpeed = useCallback(() => {
    setAppliedSpeed(draftSpeed);
    setSheetOpen(false);
  }, [draftSpeed]);

  const speedPillLabel = useMemo(() => formatSpeedLabel(appliedSpeed), [appliedSpeed]);

  return (
    <div className={s.container} ref={workbenchPopupMount ? undefined : setLocalPopupMount}>
      <section className={s.topPanel}>
        <header className={s.topNav}>
          <button type="button" className={s.navBack} onClick={handleBack} aria-label={t('accessibility.back')}>
            <CloseOutlined className={s.navBackIcon} />
          </button>
          <h1 className={`cnHeadlineMsStrong ${s.navTitle}`}>{t('originalDrafting.meetingTitle')}</h1>
          <div className={s.navActions}>
            <button type="button" className={s.iconButton} aria-label={t('accessibility.share')}>
              <PaIconShare className={s.shareIcon} />
            </button>
            <button type="button" className={s.iconButton} aria-label={t('accessibility.more')}>
              <PaIconMore className={s.moreIcon} />
            </button>
          </div>
        </header>

        <div className={s.playerBlock}>
          <div className={s.waveWrap}>
            <img src={waveTrack} alt="" aria-hidden="true" className={s.waveTrack} />
            <img src={waveProgress} alt="" aria-hidden="true" className={s.waveProgress} />
            <img src={waveMarkerStart} alt="" aria-hidden="true" className={s.markerStart} />
            <img src={waveMarker} alt="" aria-hidden="true" className={s.markerOne} />
            <img src={waveMarker} alt="" aria-hidden="true" className={s.markerTwo} />
          </div>
          <div className={s.playerControlsRow}>
            <div className={s.playerControlsLeft}>
              <button type="button" className={s.roundGhostButton} aria-label={t('originalDrafting.controls.bookmark')}>
                <img src={bookmarkIcon} alt="" aria-hidden="true" className={s.bookmarkImg} />
              </button>
              <div className={s.progressMeta}>
                <span className={`cnBodyS ${s.progressText}`}>{t('originalDrafting.progress')}</span>
                <button type="button" className={`cnBodyS ${s.speedPill}`} onClick={openSheet} aria-label={t('playbackSpeed.speedPillAria')}>
                  {speedPillLabel}
                </button>
              </div>
            </div>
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

      <section className={s.sheet}>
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
                <span className={`cnBodyL ${s.speakerName}`}>{t('originalDrafting.speaker')}</span>
                <PaIconEdit className={s.inlineIcon} />
              </div>
              <div className={s.timeAndAction}>
                <span className={`cnBodyMTight ${s.timestamp}`}>{t('originalDrafting.firstTimestamp')}</span>
                <PaIconJumpPlay className={s.inlineIcon} />
              </div>
            </header>
            <p className={`cnBodyL ${s.itemBody}`}>{t('originalDrafting.firstParagraph')}</p>
          </article>

          <div className={s.divider} />

          <article className={s.transcriptItem}>
            <header className={s.itemHeader}>
              <div className={s.speaker}>
                <img src={pendingAvatar} alt="" aria-hidden="true" className={s.pendingAvatarIcon} />
                <span className={`cnBodyL ${s.speakerName}`}>{t('originalDrafting.pendingSpeaker')}</span>
                <PaIconEdit className={s.inlineIcon} />
              </div>
              <div className={s.timeAndAction}>
                <span className={`cnBodyMTight ${s.timestamp}`}>{t('originalDrafting.secondTimestamp')}</span>
                <PaIconJumpPlay className={s.inlineIcon} />
              </div>
            </header>
            <p className={`cnBodyL ${s.itemBody} ${s.highlightText}`}>{t('originalDrafting.secondParagraph')}</p>
          </article>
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
          <div
            className={s.speedPanel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={sheetTitleId}
          >
            <header className={s.speedHeader}>
              <h2 id={sheetTitleId} className={`cnHeadlineMsStrong ${s.speedSheetTitle}`}>
                {t('playbackSpeed.sheetTitle')}
              </h2>
              <button type="button" className={s.speedHeaderClose} onClick={closeSheet} aria-label={t('playbackSpeed.closeSheetAria')}>
                <CloseOutlined className={s.speedHeaderCloseIcon} />
              </button>
            </header>

            <div className={s.speedListWrap}>
              <div className={s.speedList}>
                {SPEED_IDS.map((id) => (
                  <button key={id} type="button" className={s.speedRow} onClick={() => setDraftSpeed(id)}>
                    <span className={`cnHeadlineMs ${s.speedRowLabel}`}>{formatSpeedLabel(id)}</span>
                    {draftSpeed === id ? <CheckOutlined className={s.speedCheck} aria-hidden /> : <span className={s.speedCheckSpacer} aria-hidden />}
                  </button>
                ))}
              </div>
            </div>

            <div className={s.speedSheetFooter}>
              <button type="button" className={`cnHeadlineXsStrong ${s.speedSaveBtn}`} onClick={handleSaveSpeed}>
                {t('playbackSpeed.save')}
              </button>
            </div>
          </div>
        </HojoPopup>
      ) : null}
    </div>
  );
};

export default MeetingRecordPlaybackSpeedPage;

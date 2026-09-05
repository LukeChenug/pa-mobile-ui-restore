import React from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import HojoAddVoiceprintCard from '@/components/ui/HojoAddVoiceprintCard';
import MeetingNav from '@/components/feature/MeetingNav';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ASSET = '/assets/meeting-record/voiceprint-empty';

export function pageConfig() {
  return {
    title: i18n.t('voiceprintFlow.myVoiceprintEmpty.pageTitle', { ns: 'meeting-record-voiceprint-tip' }),
  };
}

export default function MyVoiceprintEmptyPage() {
  const { t } = useTranslation('meeting-record-voiceprint-tip');

  const handleClose = () => window.history.back?.();

  const handleAddVoiceprint = () => {
    history?.push('/meeting/voiceprint-intro');
  };

  return (
    <div className={s.page}>
      <MeetingNav
        tone="light"
        backLabel={t('accessibility.back')}
        onBack={handleClose}
        title={t('voiceprintFlow.myVoiceprint.pageTitle')}
      />

      <div className={s.body}>
        <button type="button" className={s.addCard} onClick={handleAddVoiceprint} aria-label={t('voiceprintFlow.myVoiceprintEmpty.addCardAria')}>
          <HojoAddVoiceprintCard title={t('voiceprintFlow.myVoiceprintEmpty.addCardTitle')} />
        </button>

        <section className={s.diagram} aria-label={t('voiceprintFlow.myVoiceprintEmpty.diagramAlt')}>
          <div className={s.diagramIntro}>
            <p className={`cnBodyS ${s.introLine}`}>{t('voiceprintFlow.myVoiceprintEmpty.diagramIntroLine1')}</p>
            <p className={`cnBodyS ${s.introLine}`}>{t('voiceprintFlow.myVoiceprintEmpty.diagramIntroLine2')}</p>
          </div>

          <div className={s.loopLayer} aria-hidden>
            <img src={`${ASSET}/loop-fullframe.svg`} alt="" className={s.loopSvg} />
          </div>

          <div className={s.speakerCol}>
            <div className={s.personRow}>
              <div className={s.avatarSpeaker}>
                <img src={`${ASSET}/speaker-avatar-ring.svg`} alt="" className={s.avatarSpeakerRing} />
                <img src={`${ASSET}/speaker-avatar-icon.svg`} alt="" className={s.avatarSpeakerIcon} />
              </div>
              <span className={`cnBodyS ${s.personLabel}`}>{t('voiceprintFlow.myVoiceprintEmpty.diagramSpeakerLabel')}</span>
            </div>
            <p className={`cnBodyS ${s.flowHint}`}>{t('voiceprintFlow.myVoiceprintEmpty.diagramFlowHint')}</p>
          </div>

          <p className={`cnBodyS ${s.matchLabel}`}>{t('voiceprintFlow.myVoiceprintEmpty.diagramMatchLabel')}</p>

          <div className={s.userCol}>
            <div className={s.personRow}>
              <img src={`${ASSET}/avatar-li.png`} alt="" className={s.avatarUser} />
              <span className={`cnBodyS ${s.personLabel}`}>{t('voiceprintFlow.myVoiceprintEmpty.diagramUserName')}</span>
            </div>
            <p className={`cnBodyS ${s.flowHint}`}>{t('voiceprintFlow.myVoiceprintEmpty.diagramFlowHint')}</p>
          </div>
        </section>
      </div>
    </div>
  );
}

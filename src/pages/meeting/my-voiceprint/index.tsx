import React from 'react';
import { useTranslation } from 'react-i18next';
import MeetingNav from '@/components/feature/MeetingNav';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import { PaIconChevronRight, PaIconDelete } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('voiceprintFlow.myVoiceprint.pageTitle', { ns: 'meeting-record-voiceprint-tip' }),
  };
}

export default function MyVoiceprintPage() {
  const { t } = useTranslation('meeting-record-voiceprint-tip');

  const handleClose = () => window.history.back?.();

  return (
    <div className={s.page}>
      <MeetingNav
        tone="light"
        backLabel={t('accessibility.back')}
        onBack={handleClose}
        title={t('voiceprintFlow.myVoiceprint.pageTitle')}
      />

      <div className={s.body}>
        <HojoMobileCard as="section" maxWidth="full">
          <div className={s.row}>
            <div className={s.rowLeft}>
              <img
                src="/assets/meeting-record/voiceprint-avatar-32.png"
                alt=""
                className={s.avatar}
              />
              <span className={`cnHeadlineXsStrong ${s.voiceprintName}`}>
                {t('voiceprintFlow.myVoiceprint.voiceprintLabel')}
              </span>
            </div>
            <button type="button" className={s.iconBtn} aria-label={t('voiceprintFlow.myVoiceprint.deleteAria')}>
              <PaIconDelete className={s.deleteIcon} />
            </button>
          </div>

          <div className={s.divider} aria-hidden />

          <button type="button" className={`${s.row} ${s.rowLink}`} aria-label={t('voiceprintFlow.myVoiceprint.goEditNickname')}>
            <div className={s.meta}>
              <span className={`cnHeadlineXxsStrong ${s.metaTitle}`}>
                {t('voiceprintFlow.myVoiceprint.displayNickname')}
              </span>
              <span className={`cnBodyS ${s.metaDesc}`}>{t('voiceprintFlow.myVoiceprint.displayNicknameHint')}</span>
            </div>
            <div className={s.rowRight}>
              <span className={`cnHeadlineXsStrong ${s.nickname}`}>{t('voiceprintFlow.myVoiceprint.nicknameValue')}</span>
              <PaIconChevronRight size={16} className={s.chevron} />
            </div>
          </button>
        </HojoMobileCard>
      </div>
    </div>
  );
}

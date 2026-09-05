import React, { useCallback } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import { PaBizIconRelatedMaterials, PaIconChevronRight } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('c01MeetingDataMgmtPageTitle', { ns: 'message-knowledge' }),
  };
}

export default function MeetingDataMgmtPage() {
  const { t } = useTranslation('message-knowledge');

  const onBack = useCallback(() => {
    window.history.back?.();
  }, []);

  const goMeetingContent = useCallback(() => {
    history?.push('/cloud/c01-meeting-content');
  }, []);

  const storageSize = t('c01MeetingDataMgmtStorageSize');

  return (
    <div className={s.page} data-theme="light">
      <HojoHeader
        title={t('c01MeetingDataMgmtPageTitle')}
        backgroundColor="transparent"
        onBack={onBack}
      />

      <main className={s.main}>
        <HojoMobileCard
          maxWidth="full"
          as="section"
          className={s.meetingCard}
          aria-label={t('c01MeetingDataMgmtSyncSectionAria')}
        >
          <div className={s.meetingCardHead}>
            <div className={s.meetingCardTitleRow}>
              <span className={s.meetingBrandIcon} aria-hidden>
                <PaBizIconRelatedMaterials size={32} />
              </span>
              <h2 className={`cnHeadlineMsStrong ${s.meetingCardTitle}`}>{t('c01MeetingDataMgmtMeetingTitle')}</h2>
            </div>
            <p className={`cnBodyM ${s.meetingCardDesc}`}>{t('c01MeetingDataMgmtMeetingDesc')}</p>
          </div>
        </HojoMobileCard>

        <HojoMobileCard
          maxWidth="full"
          as="section"
          className={s.meetingCard}
          aria-label={t('c01MeetingDataMgmtStorageSectionAria')}
        >
          <button
            type="button"
            className={s.storageLinkRow}
            aria-label={t('c01MeetingDataMgmtViewStorageAria', { size: storageSize })}
            onClick={goMeetingContent}
          >
            <span className={`cnHeadlineMs ${s.storageLinkLabel}`}>{t('c01MeetingDataMgmtViewStorage')}</span>
            <span className={s.storageLinkEnd}>
              <span className={`cnBodyS ${s.storageLinkValue}`}>{storageSize}</span>
              <PaIconChevronRight size={16} className={s.storageLinkChevron} style={{ color: 'var(--text-secondary)' }} />
            </span>
          </button>
        </HojoMobileCard>
      </main>
    </div>
  );
}

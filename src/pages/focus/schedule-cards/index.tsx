import React from 'react';
import { useTranslation } from 'react-i18next';
import HojoButton from '@/components/ui/HojoButton';
import HojoMobileSectionDivider from '@/components/ui/HojoMobileSectionDivider';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'schedule-cards' }),
  };
}

function FocusActionButton({ label }: { label: string }) {
  return (
    <HojoButton className={`cnAiHeadlineXsStrong ${s.actionButton}`} size="small" variant="default">
      {label}
    </HojoButton>
  );
}

function ScheduleCard({
  title,
  time,
  iconSrc = '/assets/focus/schedule-cards/title-icon.svg',
  extraLines = [],
  tagText,
  actionText,
}: {
  title: string;
  time: string;
  iconSrc?: string;
  extraLines?: Array<{ text: string; underline?: boolean }>;
  tagText: string;
  actionText: string;
}) {
  return (
    <article className={s.card}>
      <div className={s.content}>
        <div className={s.topBlock}>
          <div className={s.header}>
            <img className={s.scheduleIcon} src={iconSrc} alt="" aria-hidden />
            <div className={s.titleBlock}>
              <h2 className={`cnHeadlineMsStrong ${s.title}`}>{title}</h2>
              <p className={`cnBodyMTight ${s.time}`}>{time}</p>
              {extraLines.map((line, index) => (
                <p key={`${line.text}-${index}`} className={`cnBodyMTight ${line.underline ? s.meetingLink : s.attendees}`}>
                  {line.text}
                </p>
              ))}
            </div>
          </div>

          <HojoMobileSectionDivider variant="listCard" className={s.divider} />
        </div>

        <div className={s.footer}>
          <div className={s.leftInfo}>
            <img className={s.leftInfoIcon} src="/assets/focus/schedule-cards/create-schedule-icon.svg" alt="" aria-hidden />
            <span className={`cnBodyMTight ${s.leftInfoText}`}>{tagText}</span>
          </div>
          <FocusActionButton label={actionText} />
        </div>
      </div>
    </article>
  );
}

export default function ScheduleCardsPage() {
  const { t } = useTranslation('schedule-cards');

  return (
    <div className={s.page}>
      <div className={s.container}>
        <ScheduleCard
          title={t('cards.first.title')}
          time={t('cards.first.time')}
          extraLines={[
            { text: t('cards.first.attendees') },
            { text: t('cards.first.meetingLink'), underline: true },
          ]}
          tagText={t('cards.first.tagText')}
          actionText={t('cards.first.actionText')}
        />
        <ScheduleCard
          title={t('cards.second.title')}
          time={t('cards.second.time')}
          tagText={t('cards.second.tagText')}
          actionText={t('cards.second.actionText')}
        />
        <ScheduleCard
          iconSrc="/assets/focus/schedule-cards/sports-title-icon.svg"
          title={t('cards.third.title')}
          time={t('cards.third.time')}
          extraLines={[{ text: t('cards.third.trainingDuration') }, { text: t('cards.third.heartRate') }]}
          tagText={t('cards.third.tagText')}
          actionText={t('cards.third.actionText')}
        />
      </div>
    </div>
  );
}

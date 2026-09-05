import * as React from 'react';
import { useTranslation } from 'react-i18next';

import { HojoCalendar } from '@/components/ui/HojoCalendar';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'calendar' }),
  };
}

export default function CalendarDemo() {
  const { t, i18n: i18next } = useTranslation('calendar');
  const [date1, setDate1] = React.useState<Date | undefined>(new Date());
  const [date2, setDate2] = React.useState<Date | undefined>(new Date());
  const formatter = React.useMemo(
    () => new Intl.DateTimeFormat(i18next.language || 'en-US'),
    [i18next.language],
  );

  return (
    <div className={s.container}>
      <h1 className={`cnHeadlineMsStrong ${s.title}`}>{t('pageTitle')}</h1>

      {/* 基础样式 */}
      <div className={s.section}>
        <h2 className={`cnBodyM ${s.sectionTitle}`}>{t('sections.baseStyle')}</h2>
        <p className={`cnBodyS ${s.subtitle}`}>
          {t('selectedLabel', { date: date1 ? formatter.format(date1) : '-' })}
        </p>
        <div className={s.calendarWrapper}>
          <HojoCalendar mode="single" selected={date1} onSelect={setDate1} />
        </div>
      </div>

      {/* 下拉选择器样式 */}
      <div className={s.section}>
        <h2 className={`cnBodyM ${s.sectionTitle}`}>{t('sections.dropdownStyle')}</h2>
        <p className={`cnBodyS ${s.subtitle}`}>
          {t('selectedLabel', { date: date2 ? formatter.format(date2) : '-' })}
        </p>
        <div className={s.calendarWrapper}>
          <HojoCalendar mode="single" selected={date2} onSelect={setDate2} />
        </div>
      </div>
    </div>
  );
}

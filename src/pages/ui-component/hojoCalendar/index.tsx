import React from 'react';
import { HojoCalendar } from '@/components/ui/HojoCalendar';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'Calendar 示例',
  };
}

export default function CalendarDemo() {
  const [date1, setDate1] = React.useState<Date | undefined>(new Date());

  return (
    <UiComponentDocPage title="Calendar 日历组件" description="单选日期日历，支持 mode、selected、onSelect。">
      <div className={s.section}>
        <h2 className={sectionTitleClass(s.sectionTitle)}>基础样式</h2>
        <p className={`cnBodyS ${s.subtitle}`}>选中: {date1?.toLocaleDateString('zh-CN')}</p>
        <article className={s.previewCard}>
          <div className={s.calendarWrapper}>
            <HojoCalendar
              mode="single"
              selected={date1}
              onSelect={setDate1}
            />
          </div>
        </article>
      </div>
    </UiComponentDocPage>
  );
}

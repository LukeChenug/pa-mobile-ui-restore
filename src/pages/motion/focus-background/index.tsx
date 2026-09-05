import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import DownOutlined from '@ant-design/icons/DownOutlined';
import StatusBar from '@/components/feature/StatusBar';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

// 不同日期的内容配置
const dateContentMap = {
  13: {
    subtitleKey: 'dates.13.subtitle',
    titleLine1Key: 'dates.13.titleLine1',
    titleLine2Key: 'dates.13.titleLine2',
    showTaskCard: true,
    taskTitleKey: 'dates.13.taskTitle',
    taskTimeKey: 'dates.13.taskTime',
  },
  14: {
    subtitleKey: 'dates.14.subtitle',
    titleLine1Key: 'dates.14.titleLine1',
    titleLine2Key: 'dates.14.titleLine2',
    showTaskCard: false,
  },
};

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'focus-background' }),
  };
}

export default function FocusBackgroundPage() {
  const { t } = useTranslation('focus-background');
  const [selectedDate, setSelectedDate] = useState('13');
  const currentContent = dateContentMap[selectedDate] || dateContentMap['13'];
  const dayLabels = t('calendarDays', { returnObjects: true }) as string[];

  const calendarDays = [
    { day: dayLabels[0], date: '10' },
    { day: dayLabels[1], date: '11' },
    { day: dayLabels[2], date: '12' },
    { day: dayLabels[3], date: '13' },
    { day: dayLabels[4], date: '14' },
    { day: dayLabels[5], date: '15' },
    { day: dayLabels[6], date: '16' },
  ];

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
  };

  return (
    <div className={s.container}>
      {/* 背景渐变层 */}
      <div className={s.backgroundGradient} />

      {/* 背景动画图形 - CSS 动画，移动端友好 */}
      <div className={`${s.blobShape} ${s.blob1}`} style={{ backgroundColor: '#E6D4CA' }} />
      <div className={`${s.blobShape} ${s.blob2}`} style={{ backgroundColor: '#EBE3C9' }} />
      <div className={`${s.blobShape} ${s.blob3}`} style={{ backgroundColor: '#EFE3CD' }} />
      <div className={`${s.blobShape} ${s.blob4}`} style={{ backgroundColor: '#EBEBEB' }} />

      {/* 状态栏（隐藏） */}
      <div className={s.statusBarWrapper}>
        <StatusBar theme="light" />
      </div>

      {/* 日期标题 */}
      <div className={s.dateHeader}>
        <span className={`cnDisplayXxsStrong ${s.monthText}`}>{t('monthLabel', { year: 2025, month: 12 })}</span>
        <div className={s.dropdownIcon}>
          <DownOutlined />
        </div>
      </div>

      {/* 日历周视图 */}
      <div className={s.calendarWeek}>
        {calendarDays.map((item, index) => (
          <div
            key={index}
            className={`${s.calendarDay} ${selectedDate === item.date ? s.calendarDayActive : ''}`}
            onClick={() => handleDateClick(item.date)}
          >
            <p className={`cnBodyXs ${s.dayLabel}`}>{item.day}</p>
            <p className={`cnDisplayXxxsStrong ${s.dayDate}`}>{item.date}</p>
          </div>
        ))}
      </div>

      {/* 副标题 */}
      <p key={`subtitle-${selectedDate}`} className={`cnBodyM ${s.subtitle} ${s.contentFadeIn}`}>
        {t(currentContent.subtitleKey)}
      </p>

      {/* 主标题 */}
      <div key={`title-${selectedDate}`} className={`${s.mainTitle} ${s.contentFadeIn}`}>
        <div className={s.titleLine}>
          <span className={`cnDisplayXxsStrong ${s.titlePrimary}`}>{t(currentContent.titleLine1Key)}</span>
        </div>
        <div className={s.titleLine}>
          <span className={`cnDisplayXxsStrong ${s.titlePrimary}`}>{t(currentContent.titleLine2Key)}</span>
          <div className={s.titleIcon}>
            <img alt={t('focusDocsAlt')} src="/assets/focus/focus-docs.svg" className={s.iconImage} />
          </div>
        </div>
      </div>

      {/* 任务卡片 */}
      {currentContent.showTaskCard && currentContent.taskTitleKey && (
        <div key={`task-${selectedDate}`} className={`${s.taskCard} ${s.contentFadeIn}`}>
          <div className={s.taskContent}>
            <div className={s.taskText}>
              <p className={`cnHeadlineMsStrong ${s.taskTitle}`}>{t(currentContent.taskTitleKey)}</p>
              <p className={`cnBodyM ${s.taskTime}`}>{t(currentContent.taskTimeKey!)}</p>
            </div>
            <div className={s.taskIcon}>
              <img alt={t('focusDocsAlt')} src="/assets/focus/focus-docs.svg" className={s.iconImage} />
            </div>
          </div>
        </div>
      )}

      {/* 底部模糊区域 */}
      <div key={`blur-${selectedDate}`} className={s.bottomBlur} style={{ marginTop: '30px' }} />
    </div>
  );
}

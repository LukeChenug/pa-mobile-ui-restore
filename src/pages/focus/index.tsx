import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import StatusBar from '@/components/feature/StatusBar';
import DownOutlined from '@ant-design/icons/DownOutlined';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

// 不同日期的内容配置
const dateContentMap: Record<string, {
  subtitle: string;
  titleLine1: string;
  titleLine2: string;
  showTaskCard: boolean;
  taskTitle?: string;
  taskTime?: string;
}> = {
  13: {
    subtitle: i18n.t('dates.13.subtitle', { ns: 'focus' }),
    titleLine1: i18n.t('dates.13.titleLine1', { ns: 'focus' }),
    titleLine2: i18n.t('dates.13.titleLine2', { ns: 'focus' }),
    showTaskCard: true,
    taskTitle: i18n.t('dates.13.taskTitle', { ns: 'focus' }),
    taskTime: i18n.t('dates.13.taskTime', { ns: 'focus' }),
  },
  14: {
    subtitle: i18n.t('dates.14.subtitle', { ns: 'focus' }),
    titleLine1: i18n.t('dates.14.titleLine1', { ns: 'focus' }),
    titleLine2: i18n.t('dates.14.titleLine2', { ns: 'focus' }),
    showTaskCard: false,
  },
};

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'focus' }),
  };
}

export default function FocusPage() {
  const { t } = useTranslation('focus');
  const [selectedDate, setSelectedDate] = useState('13');
  const currentContent = dateContentMap[selectedDate] || dateContentMap['13'];

  const calendarDays = [
    { day: t('calendar.sunday'), date: '10' },
    { day: t('calendar.monday'), date: '11' },
    { day: t('calendar.tuesday'), date: '12' },
    { day: t('calendar.wednesday'), date: '13' },
    { day: t('calendar.thursday'), date: '14' },
    { day: t('calendar.friday'), date: '15' },
    { day: t('calendar.saturday'), date: '16' },
  ];

  const handleDateClick = (date: string) => {
    setSelectedDate(date);
  };

  return (
    <div className={s.container}>
      {/* 背景渐变层 */}
      <div className={s.backgroundGradient} />

      {/* 背景动画图形 */}
      {/* 图形1 - Ellipse 24164 #EFE2CB */}
      <div className={`${s.blobShape} ${s.blob1}`}>
        <svg viewBox="0 0 371.41 274.852" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M371.41 197.278C349.027 295.333 165.705 285.74 55.9252 248.437C-41.0633 197.278 17.5567 161.25 17.5567 116.808C17.5567 72.3656 107.408 5.42902 151.85 5.42902C273.354 -34.0068 371.41 152.836 371.41 197.278Z" fill="#EFE2CB" />
        </svg>
      </div>

      {/* 图形2 - Vector 4313 #E6D0CA (右下中部) */}
      <div className={`${s.blobShape} ${s.blob2}`}>
        <svg viewBox="0 0 238.738 280.353" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M157.699 280.353L0 43.8052L78.8493 0L178.506 132.51H238.738V280.353H157.699Z" fill="#E6D0CA" />
        </svg>
      </div>

      {/* 图形3 - Vector 4311 #E9E3CD */}
      <div className={`${s.blobShape} ${s.blob3}`}>
        <svg viewBox="0 0 261.808 231.263" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M261.808 0H0L8.727 231.263C65.4519 130.904 201.083 137.085 261.808 152.721V0Z" fill="#E9E3CD" />
        </svg>
      </div>

      {/* 图形4 - Vector 4312 浅白色 #EBEBEB */}
      <div className={`${s.blobShape} ${s.blob4}`}>
        <svg viewBox="0 0 199.77 184.541" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M199.77 0V184.541C199.77 184.541 170.525 124.133 120.287 74.446C82.9818 37.5495 27.1041 9.7981 0 0H199.77Z" fill="#EBEBEB" />
        </svg>
      </div>

      {/* 状态栏（隐藏） */}
      <div className={s.statusBarWrapper}>
        <StatusBar theme="light" />
      </div>

      {/* 日期标题 */}
      <div className={s.dateHeader}>
        <span className={`cnDisplayXxsStrong ${s.monthText}`}>{t('monthLabel')}</span>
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
        {currentContent.subtitle}
      </p>

      {/* 主标题 */}
      <div key={`title-${selectedDate}`} className={`${s.mainTitle} ${s.contentFadeIn}`}>
        <div className={s.titleLine}>
          <span className={`cnDisplayXxsStrong ${s.titlePrimary}`}>{currentContent.titleLine1}</span>
        </div>
        <div className={s.titleLine}>
          <span className={`cnDisplayXxsStrong ${s.titlePrimary}`}>{currentContent.titleLine2}</span>
          <div className={s.titleIcon}>
            <img alt={t('iconAlt')} src="/assets/focus/focus-docs.svg" className={s.iconImage} />
          </div>
        </div>
      </div>

      {/* 任务卡片 */}
      {currentContent.showTaskCard && currentContent.taskTitle && (
        <div key={`task-${selectedDate}`} className={`${s.taskCard} ${s.contentFadeIn}`}>
          <div className={s.taskContent}>
            <div className={s.taskText}>
              <p className={`cnHeadlineMsStrong ${s.taskTitle}`}>{currentContent.taskTitle}</p>
              <p className={`cnBodyM ${s.taskTime}`}>{currentContent.taskTime}</p>
            </div>
            <div className={s.taskIcon}>
              <img alt={t('iconAlt')} src="/assets/focus/focus-docs.svg" className={s.iconImage} />
            </div>
          </div>
        </div>
      )}

      {/* 底部模糊区域 */}
      <div key={`blur-${selectedDate}`} className={s.bottomBlur} style={{ marginTop: '30px' }} />
    </div>
  );
}

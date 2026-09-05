import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PickerView } from 'antd-mobile';
import { format } from 'date-fns';
import { enUS, es, fr, ja, zhCN, zhHK } from 'date-fns/locale';
import { HojoCalendar } from '@/components/ui/HojoCalendar';
import HojoCalendarMonth from '@/components/ui/HojoCalendarMonth';
import {
  PaIconClose,
  PaIconScheduleAddAttachment,
  PaIconScheduleChevrons,
} from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

// 日程类型配置：不同类型对应不同标题占位符与表单展示（设计稿 938-6731 / 938-7258 / 938-7520 / 938-7790）
const SCHEDULE_TYPES = [
  { id: 'normal', name: i18n.t('scheduleTypes.normal.name', { ns: 'schedule-create' }), color: '#76a9d5', titlePlaceholder: i18n.t('scheduleTypes.normal.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
  { id: 'sports', name: i18n.t('scheduleTypes.sports.name', { ns: 'schedule-create' }), color: '#7ed56f', titlePlaceholder: i18n.t('scheduleTypes.sports.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
  { id: 'meeting', name: i18n.t('scheduleTypes.meeting.name', { ns: 'schedule-create' }), color: '#f5a623', titlePlaceholder: i18n.t('scheduleTypes.meeting.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/icon-meeting-60px.svg' },
  { id: 'movie', name: i18n.t('scheduleTypes.movie.name', { ns: 'schedule-create' }), color: '#bd10e0', titlePlaceholder: i18n.t('scheduleTypes.movie.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
  { id: 'flight', name: i18n.t('scheduleTypes.flight.name', { ns: 'schedule-create' }), color: '#4a90d9', titlePlaceholder: i18n.t('scheduleTypes.flight.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
  { id: 'train', name: i18n.t('scheduleTypes.train.name', { ns: 'schedule-create' }), color: '#50e3c2', titlePlaceholder: i18n.t('scheduleTypes.train.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
];

// 重复选项
const REPEAT_OPTIONS = [
  { id: 'none', name: i18n.t('repeat.none', { ns: 'schedule-create' }) },
  { id: 'daily', name: i18n.t('repeat.daily', { ns: 'schedule-create' }) },
  { id: 'weekly', name: i18n.t('repeat.weekly', { ns: 'schedule-create' }) },
  { id: 'monthly', name: i18n.t('repeat.monthly', { ns: 'schedule-create' }) },
  { id: 'yearly', name: i18n.t('repeat.yearly', { ns: 'schedule-create' }) },
];

// 提醒选项
const REMIND_OPTIONS = [
  { id: 'none', name: i18n.t('remind.none', { ns: 'schedule-create' }) },
  { id: '5min', name: i18n.t('remind.5min', { ns: 'schedule-create' }) },
  { id: '15min', name: i18n.t('remind.15min', { ns: 'schedule-create' }) },
  { id: '30min', name: i18n.t('remind.30min', { ns: 'schedule-create' }) },
  { id: '1hour', name: i18n.t('remind.1hour', { ns: 'schedule-create' }) },
  { id: '1day', name: i18n.t('remind.1day', { ns: 'schedule-create' }) },
];

// 时间选项生成
const generateTimeOptions = () => {
  const hours = Array.from({ length: 24 }, (_, i) => ({
    label: i.toString().padStart(2, '0'),
    value: i.toString().padStart(2, '0'),
  }));
  const minutes = Array.from({ length: 12 }, (_, i) => ({
    label: (i * 5).toString().padStart(2, '0'),
    value: (i * 5).toString().padStart(2, '0'),
  }));
  return [hours, minutes];
};

// 展开状态类型（统一管理日历和时间选择器）
type ExpandType = 'none' | 'startDate' | 'endDate' | 'startTime' | 'endTime';

const getDateFnsLocale = () => {
  switch (i18n.language) {
    case 'zh-CN':
      return zhCN;
    case 'zh-HK':
      return zhHK;
    case 'es-ES':
      return es;
    case 'fr-FR':
      return fr;
    case 'ja-JP':
      return ja;
    case 'en-US':
    default:
      return enUS;
  }
};

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'schedule-create' }),
  };
}

export default function ScheduleCreatePage() {
  const { t } = useTranslation('schedule-create');
  // 表单状态
  const [title, setTitle] = useState('');
  const [scheduleType, setScheduleType] = useState('normal');
  const [startDate, setStartDate] = useState<Date>(new Date(2026, 0, 22));
  const [startTime, setStartTime] = useState(['15', '00']);
  const [endDate, setEndDate] = useState<Date>(new Date(2026, 0, 22));
  const [endTime, setEndTime] = useState(['15', '00']);
  const [repeat, setRepeat] = useState('none');
  const [remind, setRemind] = useState('none');
  const [aiSuggestion, setAiSuggestion] = useState(false);
  const [participants, setParticipants] = useState('');
  const [location, setLocation] = useState('');
  const [note, setNote] = useState('');
  // 会议：会议纪要、会议链接
  const [meetingMinutes, setMeetingMinutes] = useState('');
  const [meetingLink, setMeetingLink] = useState('');
  // 电影：影院信息、座位号
  const [cinemaInfo, setCinemaInfo] = useState('');
  const [movieSeatNumber, setMovieSeatNumber] = useState('');
  // 航班：航班号、出发日期、座位号、登机口
  const [flightNumber, setFlightNumber] = useState('');
  const [flightDepartureDate, setFlightDepartureDate] = useState<Date>(new Date(2026, 0, 22));
  const [flightSeatNumber, setFlightSeatNumber] = useState('');
  const [gateNumber, setGateNumber] = useState('');
  // 运动：训练时长、运动心率
  const [trainingDuration, setTrainingDuration] = useState(i18n.t('defaults.trainingDuration', { ns: 'schedule-create' }));
  const [heartRateRange, setHeartRateRange] = useState('');
  // 火车：车次、出发站、到达站
  const [trainNumber, setTrainNumber] = useState('');
  const [departureStation, setDepartureStation] = useState('');
  const [arrivalStation, setArrivalStation] = useState('');

  // 统一的展开状态（日历或时间选择器）
  const [expandType, setExpandType] = useState<ExpandType>('none');
  // 日程类型选择器是否展开；收回时先播收起动画再关闭
  const [typeSelectorOpen, setTypeSelectorOpen] = useState(false);
  const [typePopoverExiting, setTypePopoverExiting] = useState(false);
  const typeTriggerRef = useRef<HTMLDivElement>(null);
  const typePopoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finishCloseTypePopover = () => {
    if (typePopoverCloseTimerRef.current) {
      clearTimeout(typePopoverCloseTimerRef.current);
      typePopoverCloseTimerRef.current = null;
    }
    setTypeSelectorOpen(false);
    setTypePopoverExiting(false);
  };

  const startCloseTypePopover = () => {
    setTypePopoverExiting(true);
    if (typePopoverCloseTimerRef.current) clearTimeout(typePopoverCloseTimerRef.current);
    typePopoverCloseTimerRef.current = setTimeout(finishCloseTypePopover, 400);
  };

  const handleTypePopoverAnimationEnd = (e: React.AnimationEvent) => {
    if (typePopoverExiting && (e.animationName === 'typePopoverDisappear' || String(e.animationName).includes('Disappear'))) {
      finishCloseTypePopover();
    }
  };

  // 点击浮窗外部：先播收起动画，动画结束后再关闭
  useEffect(() => {
    if (!typeSelectorOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const el = typeTriggerRef.current;
      if (el && !el.contains(e.target as Node)) startCloseTypePopover();
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [typeSelectorOpen]);

  // 获取当前类型信息
  const currentType = SCHEDULE_TYPES.find(t2 => t2.id === scheduleType) || SCHEDULE_TYPES[0];
  const currentRepeat = REPEAT_OPTIONS.find(r => r.id === repeat) || REPEAT_OPTIONS[0];
  const currentRemind = REMIND_OPTIONS.find(r => r.id === remind) || REMIND_OPTIONS[0];
  const dateLocale = getDateFnsLocale();

  // 格式化日期显示（简短格式：1月22日）
  const formatDateFull = (date: Date) => format(date, t('dateFormats.full'), { locale: dateLocale });
  const formatTimeDisplay = (time: string[]) => `${time[0]}:${time[1]}`;

  // 切换展开状态
  const toggleExpand = (type: ExpandType) => {
    setExpandType(expandType === type ? 'none' : type);
  };

  // 处理时间选择
  const handleTimeChange = (val: (string | null)[]) => {
    const timeValue = val.map(v => v || '00') as string[];
    if (expandType === 'startTime') {
      setStartTime(timeValue);
    } else if (expandType === 'endTime') {
      setEndTime(timeValue);
    }
  };

  // 处理日期选择
  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    if (expandType === 'startDate') {
      setStartDate(date);
      // 如果开始日期晚于结束日期，自动调整结束日期
      if (date > endDate) {
        setEndDate(date);
      }
    } else if (expandType === 'endDate') {
      setEndDate(date);
    }
  };

  // 处理关闭
  const handleClose = () => {
    window.history.back();
  };

  // 处理提交
  const handleSubmit = () => {
    // eslint-disable-next-line no-console
    console.log('提交日程', {
      title,
      scheduleType,
      startDate,
      startTime,
      endDate,
      endTime,
      repeat,
      remind,
      aiSuggestion,
      participants,
      location,
      note,
      ...(scheduleType === 'meeting' && { meetingMinutes, meetingLink }),
      ...(scheduleType === 'movie' && { cinemaInfo, movieSeatNumber }),
      ...(scheduleType === 'flight' && { flightNumber, flightDepartureDate, flightSeatNumber, gateNumber }),
      ...(scheduleType === 'sports' && { trainingDuration, heartRateRange }),
      ...(scheduleType === 'train' && { trainNumber, departureStation, arrivalStation }),
    });
  };

  // 按类型展示的动态区（结束时间与重复之间）：会议/电影/航班/运动/火车 各有一套字段；常规无专属字段
  const isMeeting = scheduleType === 'meeting';
  const isMovie = scheduleType === 'movie';
  const isFlight = scheduleType === 'flight';
  const isSports = scheduleType === 'sports';
  const isTrain = scheduleType === 'train';

  return (
    <div className={s.container}>
      {/* 背景遮罩层 */}
      <div className={s.backdrop} />

      {/* 弹出面板 */}
      <div className={s.panel}>
        {/* 头部 */}
        <div className={s.header}>
          <button className={s.closeBtn} onClick={handleClose} aria-label={t('actions.close')}>
            <PaIconClose className={s.headerIcon} />
          </button>
          <h1 className={`cnHeadlineMsStrong ${s.headerTitle}`}>{t('pageTitle')}</h1>
          <button className={s.submitBtn} onClick={handleSubmit} aria-label={t('actions.done')}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className={s.headerIconSvg}>
              <circle cx="18" cy="18" r="18" fill="rgba(43,45,40,0.08)" />
              <path d="M12 18L16 22L24 14" stroke="#2B2D28" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* 表单内容 */}
        <div className={s.formContent}>
          {/* 日程标题 - 按日程类型展示不同占位符与图标 */}
          <div className={s.formCard}>
            <div className={s.titleRow}>
              <input
                type="text"
                className={`cnBodyXl ${s.titleInput}`}
                placeholder={t(`scheduleTypes.${currentType.id}.titlePlaceholder`)}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                maxLength={30}
              />
              <div className={s.iconSelector}>
                <div className={s.iconWrapper}>
                  <img src={currentType.icon} alt="" className={s.scheduleIcon} aria-hidden />
                </div>
              </div>
            </div>
          </div>

          {/* 日程类型 + 时间 */}
          <div className={s.formCard}>
            {/* 日程类型 - 点击「常规」右侧展开弹窗，弹窗在「常规」右下角弹出 */}
            <div className={s.typeRowWrapper}>
              <div
                className={s.formRow}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (typeSelectorOpen && !typePopoverExiting) {
                    startCloseTypePopover();
                  } else if (!typeSelectorOpen) {
                    if (typePopoverCloseTimerRef.current) {
                      clearTimeout(typePopoverCloseTimerRef.current);
                      typePopoverCloseTimerRef.current = null;
                    }
                    setTypePopoverExiting(false);
                    setTypeSelectorOpen(true);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (typeSelectorOpen && !typePopoverExiting) startCloseTypePopover();
                    else if (!typeSelectorOpen) {
                      if (typePopoverCloseTimerRef.current) {
                        clearTimeout(typePopoverCloseTimerRef.current);
                        typePopoverCloseTimerRef.current = null;
                      }
                      setTypePopoverExiting(false);
                      setTypeSelectorOpen(true);
                    }
                  }
                }}
                aria-expanded={typeSelectorOpen}
                aria-haspopup="listbox"
              >
                <span className={`cnBodyM ${s.formLabel}`}>{t('fields.scheduleType')}</span>
                <div className={`${s.formValue} ${s.typeTriggerValue}`} ref={typeTriggerRef}>
                  <span className={`cnBodyM ${s.typeText}`}>{t(`scheduleTypes.${currentType.id}.name`)}</span>
                  <PaIconScheduleChevrons className={s.rowArrow} />
                  {/* 日程类型弹窗：在「常规」右下角弹出，仅列表 */}
                  {typeSelectorOpen && (
                    <div
                      className={`${s.typePopover} ${typePopoverExiting ? s.typePopoverExiting : ''}`}
                      role="dialog"
                      aria-label={t('fields.scheduleTypePicker')}
                      onAnimationEnd={handleTypePopoverAnimationEnd}
                    >
                      <div className={s.typePopoverList} role="listbox">
                        {SCHEDULE_TYPES.map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            role="option"
                            aria-selected={scheduleType === type.id}
                            className={s.typePopoverItem}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              setScheduleType(type.id);
                              startCloseTypePopover();
                            }}
                          >
                            <span className={`cnBodyM ${s.typeText}`}>{t(`scheduleTypes.${type.id}.name`)}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 与日程类型同容器：按类型在下方扩展输入行（不新增卡片） */}
            {isMeeting && (
              <>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.meetingMinutes.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('fields.meetingMinutes.placeholder')}
                      value={meetingMinutes}
                      onChange={(e) => setMeetingMinutes(e.target.value)}
                    />
                  </div>
                </div>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.meetingLink.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('fields.meetingLink.placeholder')}
                      value={meetingLink}
                      onChange={(e) => setMeetingLink(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}
            {isMovie && (
              <>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.cinemaInfo.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('fields.cinemaInfo.placeholder')}
                      value={cinemaInfo}
                      onChange={(e) => setCinemaInfo(e.target.value)}
                    />
                  </div>
                </div>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.movieSeatNumber.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('fields.movieSeatNumber.placeholder')}
                      value={movieSeatNumber}
                      onChange={(e) => setMovieSeatNumber(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}
            {isFlight && (
              <>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.flightNumber.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('fields.flightNumber.placeholder')}
                      value={flightNumber}
                      onChange={(e) => setFlightNumber(e.target.value)}
                    />
                  </div>
                </div>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.flightDepartureDate.label')}</span>
                  <div className={s.formValue}>
                    <span className={`cnBodyM ${s.formValueText}`}>{formatDateFull(flightDepartureDate)}</span>
                    <PaIconScheduleChevrons className={s.rowArrow} />
                  </div>
                </div>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.flightSeatNumber.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('fields.flightSeatNumber.placeholder')}
                      value={flightSeatNumber}
                      onChange={(e) => setFlightSeatNumber(e.target.value)}
                    />
                  </div>
                </div>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.gateNumber.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('common.enterPlaceholder')}
                      value={gateNumber}
                      onChange={(e) => setGateNumber(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}
            {isSports && (
              <>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.trainingDuration.label')}</span>
                  <div className={s.formValue}>
                    <span className={`cnBodyM ${s.formValueText}`}>{trainingDuration}</span>
                    <PaIconScheduleChevrons className={s.rowArrow} />
                  </div>
                </div>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.heartRateRange.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('fields.heartRateRange.placeholder')}
                      value={heartRateRange}
                      onChange={(e) => setHeartRateRange(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}
            {isTrain && (
              <>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.trainNumber.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('common.enterPlaceholder')}
                      value={trainNumber}
                      onChange={(e) => setTrainNumber(e.target.value)}
                    />
                  </div>
                </div>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.departureStation.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('common.enterPlaceholder')}
                      value={departureStation}
                      onChange={(e) => setDepartureStation(e.target.value)}
                    />
                  </div>
                </div>
                <div className={s.divider} />
                <div className={s.formRow}>
                  <span className={`cnBodyM ${s.formLabel}`}>{t('fields.arrivalStation.label')}</span>
                  <div className={s.formValue}>
                    <input
                      type="text"
                      className={`cnBodyM ${s.formValueInput}`}
                      placeholder={t('common.enterPlaceholder')}
                      value={arrivalStation}
                      onChange={(e) => setArrivalStation(e.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

            <div className={s.divider} />

            {/* 开始时间 */}
            <div className={s.formRow}>
              <span className={`cnBodyM ${s.formLabel}`}>{t('fields.startTime')}</span>
              <div className={s.formValue}>
                <div
                  className={`${s.timeSelector} ${expandType === 'startDate' ? s.active : ''}`}
                  onClick={() => toggleExpand('startDate')}
                >
                  <span className={`cnBodyM ${s.timePill}`}>{formatDateFull(startDate)}</span>
                </div>
                <div
                  className={`${s.timeSelector} ${expandType === 'startTime' ? s.active : ''}`}
                  onClick={() => toggleExpand('startTime')}
                >
                  <span className={`cnBodyM ${s.timePill}`}>{formatTimeDisplay(startTime)}</span>
                </div>
              </div>
            </div>

            <div className={s.divider} />

            {/* 内联展开区域 - 开始日期/时间 */}
            {(expandType === 'startDate' || expandType === 'startTime') && (
              <>
                <div className={s.inlineExpandWrapper}>
                  {expandType === 'startDate' && (
                    <HojoCalendarMonth
                      value={startDate}
                      onSelect={handleDateSelect}
                    />
                  )}
                  {expandType === 'startTime' && (
                    <PickerView
                      columns={timeColumns}
                      value={startTime}
                      onChange={handleTimeChange}
                    />
                  )}
                </div>
                <div className={s.divider} />
              </>
            )}

            {/* 结束时间 */}
            <div className={s.formRow}>
              <span className={`cnBodyM ${s.formLabel}`}>{t('fields.endTime')}</span>
              <div className={s.formValue}>
                <div
                  className={`${s.timeSelector} ${expandType === 'endDate' ? s.active : ''}`}
                  onClick={() => toggleExpand('endDate')}
                >
                  <span className={`cnBodyM ${s.timePill}`}>{formatDateFull(endDate)}</span>
                </div>
                <div
                  className={`${s.timeSelector} ${expandType === 'endTime' ? s.active : ''}`}
                  onClick={() => toggleExpand('endTime')}
                >
                  <span className={`cnBodyM ${s.timePill}`}>{formatTimeDisplay(endTime)}</span>
                </div>
              </div>
            </div>

            {/* 内联展开区域 - 结束日期/时间 */}
            {(expandType === 'endDate' || expandType === 'endTime') && (
              <>
                <div className={s.inlineExpandWrapper}>
                  {expandType === 'endDate' && (
                    <HojoCalendarMonth
                      value={endDate}
                      onSelect={handleDateSelect}
                      disabledDate={(date) => date < startDate}
                    />
                  )}
                  {expandType === 'endTime' && (
                    <PickerView
                      columns={timeColumns}
                      value={endTime}
                      onChange={handleTimeChange}
                    />
                  )}
                </div>
              </>
            )}
          </div>

          {/* 重复 + 提醒 */}
          <div className={s.formCard}>
            {/* 重复 */}
            <div className={s.formRow}>
              <span className={`cnBodyM ${s.formLabel}`}>{t('fields.repeat')}</span>
              <div className={s.formValue}>
                <span className={`cnBodyM ${s.formValueText}`}>{currentRepeat.name}</span>
                <PaIconScheduleChevrons className={s.rowArrow} />
              </div>
            </div>

            <div className={s.divider} />

            {/* 提醒 */}
            <div className={s.formRow}>
              <span className={`cnBodyM ${s.formLabel}`}>{t('fields.remind')}</span>
              <div className={s.formValue}>
                <span className={`cnBodyM ${s.formValueText}`}>{currentRemind.name}</span>
                <PaIconScheduleChevrons className={s.rowArrow} />
              </div>
            </div>
          </div>

          {/* AI 动态建议 - Icon 与标题同一行，摘要与 Icon 左对齐 */}
          <div className={s.formCard}>
            <div className={s.aiSuggestionRow}>
              <div className={s.aiSuggestionLeft}>
                <div className={s.aiSuggestionTitleRow}>
                  <img src="/assets/focus/icon-ai-14px.svg" alt="" className={s.aiSuggestionIcon} aria-hidden />
                  <span className={`cnBodyM ${s.aiSuggestionTitle}`}>{t('aiSuggestion.title')}</span>
                </div>
                <p className={`cnBodyS ${s.aiSuggestionDesc}`}>{t('aiSuggestion.description')}</p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={aiSuggestion}
                className={`${s.toggle} ${aiSuggestion ? s.toggleOn : ''}`}
                onClick={() => setAiSuggestion((v) => !v)}
              >
                <span className={s.toggleThumb} />
              </button>
            </div>
          </div>

          {/* 参与人 + 位置信息（固定，所有类型都展示，与设计稿一致） */}
          <div className={s.formCard}>
            <div className={s.formRow}>
              <span className={`cnBodyM ${s.formLabel}`}>{t('fields.participants.label')}</span>
              <div className={s.formValue}>
                <input
                  type="text"
                  className={`cnBodyM ${s.formValueInput}`}
                  placeholder={t('common.enterPlaceholder')}
                  value={participants}
                  onChange={(e) => setParticipants(e.target.value)}
                />
              </div>
            </div>
            <div className={s.divider} />
            <div className={s.formRow}>
              <span className={`cnBodyM ${s.formLabel}`}>{t('fields.location.label')}</span>
              <div className={s.formValue}>
                <input
                  type="text"
                  className={`cnBodyM ${s.formValueInput}`}
                  placeholder={t('common.enterPlaceholder')}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* 备注 */}
          <div className={s.formCard}>
            <div className={s.noteSection}>
              <textarea
                className={`cnBodyM ${s.noteInput}`}
                placeholder={t('fields.note.placeholder')}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={200}
              />
              <button type="button" className={s.addAttachmentBtn}>
                <PaIconScheduleAddAttachment className={s.addAttachmentIcon} />
                <span className={`cnBodyS ${s.addAttachmentText}`}>{t('actions.addAttachment')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 时间选择列
const timeColumns = generateTimeOptions();

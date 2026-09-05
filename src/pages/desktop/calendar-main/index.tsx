import React, { useMemo, useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import dayjs, { type Dayjs } from 'dayjs';
import { format } from 'date-fns';
import { enUS, es, fr, ja, zhCN, zhHK } from 'date-fns/locale';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import enGbLocale from '@fullcalendar/core/locales/en-gb';
import esLocale from '@fullcalendar/core/locales/es';
import frLocale from '@fullcalendar/core/locales/fr';
import jaLocale from '@fullcalendar/core/locales/ja';
import zhCnLocale from '@fullcalendar/core/locales/zh-cn';
import zhTwLocale from '@fullcalendar/core/locales/zh-tw';
import type { DayHeaderContentArg, EventContentArg, EventMountArg, NowIndicatorMountArg, DateSelectArg, DateClickArg, EventClickArg } from '@fullcalendar/core';
import Lottie from 'lottie-react';
import { Button, message } from 'antd';
import { PickerView } from 'antd-mobile';
import HojoCalendarMonth from '@/components/ui/HojoCalendarMonth';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import i18nConfig from '@/i18n/i18next-config';
import mobileS from '../../focus/schedule-create/index.module.less';
import { PreMeetingPrepContent } from '../pre-meeting-prep';
import prepS from '../pre-meeting-prep/index.module.less';
import s from './index.module.less';

const FULLCALENDAR_LOCALES = {
  'en-US': enGbLocale,
  'zh-CN': zhCnLocale,
  'zh-HK': zhTwLocale,
  'es-ES': esLocale,
  'fr-FR': frLocale,
  'ja-JP': jaLocale,
} as const;

type EventKind = 'normal' | 'conflict' | 'focus';

/** 网格基准:00:00 起,1 小时 = 60px(与 slotDuration 30min × 30px 一致) */
const GRID_START_HOUR = 0;
const HOUR_HEIGHT = 60;
const DOUBLE_CLICK_INTERVAL_MS = 300;
const QUICK_CREATE_PANEL_WIDTH = 360;
const QUICK_CREATE_PANEL_HEIGHT = 620;
const DETAIL_ASSET_BASE = '/assets/desktop-calendar/schedule-detail';
const IMPORT_CALENDAR_LOADING_KEY = 'desktop-calendar-import-loading';
const IMPORT_CALENDAR_LOADING_LOTTIE_PATH = '/assets/pa/motion/motion-calendar-import-loading.json?v=20260618-calendar-import-loading-seamless';
const IMPORT_CALENDAR_SUCCESS_ICON = '/assets/pa/icon/system/system-queue-done.svg';
const IMPORT_CALENDAR_LOADING_RAY_PATHS = [
  'M13.7646 3.11791L11.5371 8.21822L9.54107 7.34713L11.77 2.24683L13.7646 3.11791Z',
  'M20.1442 8.12845L14.7677 9.56623L14.2037 7.46215L19.5817 6.02436L20.1442 8.12845Z',
  'M21.4964 14.4897L20.2018 16.2404L15.727 12.9314L17.0218 11.1822L21.4964 14.4897Z',
  'M16.0749 21.2636L13.8979 21.3422L13.6945 15.7803L15.8688 15.7003L16.0749 21.2636Z',
  'M11.6185 17.6179L7.39631 21.2466L5.97815 19.5944L10.199 15.9669L11.6185 17.6179Z',
  'M7.87324 13.3523L7.46925 15.4913L2.00003 14.4547L2.40542 12.3156L7.87324 13.3523Z',
  'M8.4694 9.90289L6.54485 10.9199L3.9456 5.9991L5.87154 4.98214L8.4694 9.90289Z',
] as const;

function topForTime(date: Dayjs): number {
  return (date.hour() + date.minute() / 60 - GRID_START_HOUR) * HOUR_HEIGHT;
}

function ImportCalendarLoadingIcon({
  animationData,
  className,
  reduceMotion,
}: {
  animationData: unknown;
  className?: string;
  reduceMotion: boolean;
}) {
  return (
    <span className={className} aria-hidden="true">
      {animationData ? (
        <Lottie
          animationData={animationData}
          loop={!reduceMotion}
          autoplay={!reduceMotion}
          className={s.importCalendarLoadingLottie}
        />
      ) : (
        <svg className={s.importCalendarLoadingFallback} viewBox="0 0 24 24" focusable="false">
          {IMPORT_CALENDAR_LOADING_RAY_PATHS.map((pathData, index) => (
            <path
              key={pathData}
              d={pathData}
              fill="currentColor"
              opacity={index === 0 ? 1 : 0.3}
            />
          ))}
        </svg>
      )}
    </span>
  );
}

/** 工作台预览层带 transform: scale,FullCalendar 基于 getBoundingClientRect 的定位
 * 会被二次缩放(语言切换等重渲染后错位)。网格为固定比例,改为按时间直接定位。 */
function fixEventPosition(info: EventMountArg) {
  const harness = info.el.closest('.fc-timegrid-event-harness') as HTMLElement | null;
  if (!harness || !info.event.start || !info.event.end) {
    return;
  }
  const start = dayjs(info.event.start);
  const end = dayjs(info.event.end);
  // FC 在 mount 后还会再写一次 harness 定位,用 rAF 保证我们的值落在其后
  requestAnimationFrame(() => {
    harness.style.top = `${topForTime(start) + 1}px`;
    harness.style.bottom = 'auto';
    harness.style.height = `${Math.max((end.diff(start, 'minute') / 60) * HOUR_HEIGHT - 2, 20)}px`;
  });
}

function fixNowIndicatorPosition(arg: NowIndicatorMountArg) {
  const indicator = arg.el as HTMLElement;
  indicator.style.top = `${topForTime(dayjs())}px`;

  if (!indicator.classList.contains('fc-timegrid-now-indicator-line')) {
    return;
  }

  requestAnimationFrame(() => {
    const todayCol = indicator.closest('.fc-timegrid-col') as HTMLElement | null;
    const timegridBody = indicator.closest('.fc-timegrid-body') as HTMLElement | null;
    const dayCols = Array.from(timegridBody?.querySelectorAll<HTMLElement>('.fc-timegrid-col') ?? []);
    const timeLabel = timegridBody?.querySelector<HTMLElement>('.fc-timegrid-now-indicator-arrow');
    if (!todayCol || dayCols.length === 0) {
      return;
    }

    const todayRect = todayCol.getBoundingClientRect();
    const firstDayRect = dayCols[0].getBoundingClientRect();
    const lastDayRect = dayCols[dayCols.length - 1].getBoundingClientRect();
    const lineStart = timeLabel
      ? Math.max(timeLabel.getBoundingClientRect().right + 10, firstDayRect.left)
      : firstDayRect.left;
    indicator.style.left = `${lineStart - todayRect.left}px`;
    indicator.style.right = `${todayRect.right - lastDayRect.right}px`;
  });
}

export function pageConfig() {
  return {
    title: i18nConfig.t('pageTitle', { ns: 'calendar-main' }),
  };
}

/** 周一为一周起点 */
function getMonday(date: Dayjs): Dayjs {
  return date.subtract((date.day() + 6) % 7, 'day');
}

function AiPanel({ nextMeetingTitle, onPrepare }: { nextMeetingTitle: string; onPrepare: () => void }) {
  const { t } = useTranslation('calendar-main');

  return (
    <section className={s.aiSection}>
      <p className={`cnHeadlineXsStrong ${s.aiSectionTitle}`}>{t('ai.sectionTitle')}</p>

      <article className={s.aiPrepCard}>
        <div className={s.aiPrepHead}>
          <span className={`cnBodyS ${s.aiPrepNext}`}>{t('ai.prepNext', { title: nextMeetingTitle, time: '15:30' })}</span>
          <span className={`cnHeadlineMsStrong ${s.aiCardTitle}`}>{t('ai.prepTitle')}</span>
        </div>
        <ol className={s.aiPrepList}>
          <li className={s.aiPrepItem}>{t('ai.prepItem1')}</li>
          <li className={s.aiPrepItem}>{t('ai.prepItem2')}</li>
        </ol>
        <div className={s.aiPrepBtns}>
          <button type="button" className={`cnBodyM ${s.aiBtnPrimary}`} onClick={onPrepare}>
            {t('ai.prepStart')}
          </button>
          <button type="button" className={`cnBodyM ${s.aiBtnGhost}`}>
            {t('ai.prepRecord')}
          </button>
        </div>
      </article>

      <article className={s.aiConflictCard}>
        <div className={s.aiConflictHead}>
          <span className={s.aiConflictDot} aria-hidden />
          <span className={`cnHeadlineMsStrong ${s.aiCardTitle}`}>{t('ai.conflictTitle')}</span>
        </div>
        <p className={`cnBodyM ${s.aiConflictBody}`}>{t('ai.conflictBody')}</p>
        <div className={s.aiSuggestion}>
          <p className={`cnBodyS ${s.aiSuggestLabel}`}>{t('ai.conflictSuggestion')}</p>
          <p className={`cnBodyS ${s.aiSuggestText}`}>{t('ai.conflictSuggestionDesc')}</p>
        </div>
      </article>
    </section>
  );
}

// ====== 移动端 schedule-create 表单（就地适配到桌面端右侧抽屉） ======
// 复用 mobile 的 SCHEDULE_TYPES / REPEAT_OPTIONS / REMIND_OPTIONS / getDateFnsLocale / generateTimeOptions

const SCHEDULE_TYPES = [
  { id: 'normal', name: i18nConfig.t('scheduleTypes.normal.name', { ns: 'schedule-create' }), titlePlaceholder: i18nConfig.t('scheduleTypes.normal.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
  { id: 'sports', name: i18nConfig.t('scheduleTypes.sports.name', { ns: 'schedule-create' }), titlePlaceholder: i18nConfig.t('scheduleTypes.sports.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
  { id: 'meeting', name: i18nConfig.t('scheduleTypes.meeting.name', { ns: 'schedule-create' }), titlePlaceholder: i18nConfig.t('scheduleTypes.meeting.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/icon-meeting-60px.svg' },
  { id: 'movie', name: i18nConfig.t('scheduleTypes.movie.name', { ns: 'schedule-create' }), titlePlaceholder: i18nConfig.t('scheduleTypes.movie.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
  { id: 'flight', name: i18nConfig.t('scheduleTypes.flight.name', { ns: 'schedule-create' }), titlePlaceholder: i18nConfig.t('scheduleTypes.flight.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
  { id: 'train', name: i18nConfig.t('scheduleTypes.train.name', { ns: 'schedule-create' }), titlePlaceholder: i18nConfig.t('scheduleTypes.train.titlePlaceholder', { ns: 'schedule-create' }), icon: '/assets/focus/focus-docs.svg' },
];

const REPEAT_OPTIONS = [
  { id: 'none', name: i18nConfig.t('repeat.none', { ns: 'schedule-create' }) },
  { id: 'daily', name: i18nConfig.t('repeat.daily', { ns: 'schedule-create' }) },
  { id: 'weekly', name: i18nConfig.t('repeat.weekly', { ns: 'schedule-create' }) },
  { id: 'monthly', name: i18nConfig.t('repeat.monthly', { ns: 'schedule-create' }) },
  { id: 'yearly', name: i18nConfig.t('repeat.yearly', { ns: 'schedule-create' }) },
];

const REMIND_OPTIONS = [
  { id: 'none', name: i18nConfig.t('remind.none', { ns: 'schedule-create' }) },
  { id: '5min', name: i18nConfig.t('remind.5min', { ns: 'schedule-create' }) },
  { id: '15min', name: i18nConfig.t('remind.15min', { ns: 'schedule-create' }) },
  { id: '30min', name: i18nConfig.t('remind.30min', { ns: 'schedule-create' }) },
  { id: '1hour', name: i18nConfig.t('remind.1hour', { ns: 'schedule-create' }) },
  { id: '1day', name: i18nConfig.t('remind.1day', { ns: 'schedule-create' }) },
];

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

const timeColumns = generateTimeOptions();

const getDateFnsLocale = () => {
  switch (i18nConfig.language) {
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

type ExpandType = 'none' | 'startDate' | 'endDate' | 'startTime' | 'endTime';

type ScheduleCreateInitialValues = {
  start: Date;
  end: Date;
  title?: string;
  scheduleType?: string;
  repeat?: string;
  remind?: string;
  participants?: string;
  location?: string;
};

type QuickCreatePanelPosition = {
  left: number;
  top: number;
};

function dateToTimeValue(date: Date) {
  return [
    date.getHours().toString().padStart(2, '0'),
    date.getMinutes().toString().padStart(2, '0'),
  ];
}

function ScheduleCreateDrawerBody({
  initialValues,
  onClose,
  onSubmit,
}: {
  initialValues: ScheduleCreateInitialValues;
  onClose: () => void;
  onSubmit: () => void;
}) {
  const { t } = useTranslation('schedule-create');
  // 表单状态
  const [title, setTitle] = useState(initialValues.title ?? '');
  const [scheduleType, setScheduleType] = useState(initialValues.scheduleType ?? 'normal');
  const [startDate, setStartDate] = useState<Date>(initialValues.start);
  const [startTime, setStartTime] = useState(dateToTimeValue(initialValues.start));
  const [endDate, setEndDate] = useState<Date>(initialValues.end);
  const [endTime, setEndTime] = useState(dateToTimeValue(initialValues.end));
  const [repeat, setRepeat] = useState(initialValues.repeat ?? 'none');
  const [remind, setRemind] = useState(initialValues.remind ?? 'none');
  const [aiSuggestion, setAiSuggestion] = useState(false);
  const [participants, setParticipants] = useState(initialValues.participants ?? '');
  const [location, setLocation] = useState(initialValues.location ?? '');
  const [note, setNote] = useState('');
  const [meetingMinutes, setMeetingMinutes] = useState('');
  const [meetingLink, setMeetingLink] = useState('');
  const [cinemaInfo, setCinemaInfo] = useState('');
  const [movieSeatNumber, setMovieSeatNumber] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [flightDepartureDate, setFlightDepartureDate] = useState<Date>(new Date(2026, 0, 22));
  const [flightSeatNumber, setFlightSeatNumber] = useState('');
  const [gateNumber, setGateNumber] = useState('');
  const [trainingDuration, setTrainingDuration] = useState(i18nConfig.t('defaults.trainingDuration', { ns: 'schedule-create' }));
  const [heartRateRange, setHeartRateRange] = useState('');
  const [trainNumber, setTrainNumber] = useState('');
  const [departureStation, setDepartureStation] = useState('');
  const [arrivalStation, setArrivalStation] = useState('');

  const [expandType, setExpandType] = useState<ExpandType>('none');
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

  useEffect(() => {
    if (!typeSelectorOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const el = typeTriggerRef.current;
      if (el && !el.contains(e.target as Node)) startCloseTypePopover();
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [typeSelectorOpen]);

  const currentType = SCHEDULE_TYPES.find((t2) => t2.id === scheduleType) || SCHEDULE_TYPES[0];
  const currentRepeat = REPEAT_OPTIONS.find((r) => r.id === repeat) || REPEAT_OPTIONS[0];
  const currentRemind = REMIND_OPTIONS.find((r) => r.id === remind) || REMIND_OPTIONS[0];
  const dateLocale = getDateFnsLocale();
  const formatDateFull = (date: Date) => format(date, t('dateFormats.full'), { locale: dateLocale });
  const formatTimeDisplay = (time: string[]) => `${time[0]}:${time[1]}`;
  const toggleExpand = (type: ExpandType) => setExpandType(expandType === type ? 'none' : type);
  const handleTimeChange = (val: (string | null)[]) => {
    const timeValue = val.map((v) => v || '00') as string[];
    if (expandType === 'startTime') setStartTime(timeValue);
    else if (expandType === 'endTime') setEndTime(timeValue);
  };
  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    if (expandType === 'startDate') {
      setStartDate(date);
      if (date > endDate) setEndDate(date);
    } else if (expandType === 'endDate') {
      setEndDate(date);
    }
  };

  const isMeeting = scheduleType === 'meeting';
  const isMovie = scheduleType === 'movie';
  const isFlight = scheduleType === 'flight';
  const isSports = scheduleType === 'sports';
  const isTrain = scheduleType === 'train';

  return (
    <>
      {/* 头部 */}
      <div className={s.drawerHeader}>
        <h1 className={`cnHeadlineMsStrong ${s.drawerTitle}`}>{t('pageTitle')}</h1>
        <button className={s.drawerCloseBtn} onClick={onClose} aria-label={t('actions.close')}>
          <HojoRemoteSvgIcon
            url="/assets/pa/icon/system/system-close-outline.svg"
            color="var(--icon-primary)"
            className={s.drawerCloseIcon}
          />
        </button>
      </div>

      {/* 表单内容 */}
      <div className={`${mobileS.formContent} ${s.drawerFormContent}`}>
        {/* 日程标题 */}
        <div className={mobileS.formCard}>
          <div className={mobileS.titleRow}>
            <input
              type="text"
              className={`cnBodyXl ${mobileS.titleInput}`}
              placeholder={t(`scheduleTypes.${currentType.id}.titlePlaceholder`)}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={30}
            />
            <div className={mobileS.iconSelector}>
              <div className={mobileS.iconWrapper}>
                <img src={currentType.icon} alt="" className={mobileS.scheduleIcon} aria-hidden />
              </div>
            </div>
          </div>
        </div>

        {/* 日程类型 + 时间 */}
        <div className={mobileS.formCard}>
          <div className={mobileS.typeRowWrapper}>
            <div
              className={mobileS.formRow}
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
              aria-expanded={typeSelectorOpen}
              aria-haspopup="listbox"
            >
              <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.scheduleType')}</span>
              <div className={`${mobileS.formValue} ${mobileS.typeTriggerValue}`} ref={typeTriggerRef}>
                <span className={`cnBodyM ${mobileS.typeText}`}>{t(`scheduleTypes.${currentType.id}.name`)}</span>
                <HojoRemoteSvgIcon
                  url="/assets/pa/icon/system/system-schedule-chevrons.svg"
                  color="var(--icon-primary)"
                  className={mobileS.rowArrow}
                />
                {typeSelectorOpen && (
                  <div
                    className={`${mobileS.typePopover} ${typePopoverExiting ? mobileS.typePopoverExiting : ''}`}
                    role="dialog"
                    aria-label={t('fields.scheduleTypePicker')}
                    onAnimationEnd={handleTypePopoverAnimationEnd}
                  >
                    <div className={mobileS.typePopoverList} role="listbox">
                      {SCHEDULE_TYPES.map((type) => (
                        <button
                          key={type.id}
                          type="button"
                          role="option"
                          aria-selected={scheduleType === type.id}
                          className={mobileS.typePopoverItem}
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setScheduleType(type.id);
                            startCloseTypePopover();
                          }}
                        >
                          <span className={`cnBodyM ${mobileS.typeText}`}>{t(`scheduleTypes.${type.id}.name`)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {isMeeting && (
            <>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.meetingMinutes.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
                    placeholder={t('fields.meetingMinutes.placeholder')}
                    value={meetingMinutes}
                    onChange={(e) => setMeetingMinutes(e.target.value)}
                  />
                </div>
              </div>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.meetingLink.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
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
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.cinemaInfo.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
                    placeholder={t('fields.cinemaInfo.placeholder')}
                    value={cinemaInfo}
                    onChange={(e) => setCinemaInfo(e.target.value)}
                  />
                </div>
              </div>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.movieSeatNumber.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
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
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.flightNumber.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
                    placeholder={t('fields.flightNumber.placeholder')}
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value)}
                  />
                </div>
              </div>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.flightDepartureDate.label')}</span>
                <div className={mobileS.formValue}>
                  <span className={`cnBodyM ${mobileS.formValueText}`}>{formatDateFull(flightDepartureDate)}</span>
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-schedule-chevrons.svg"
                    color="var(--icon-primary)"
                    className={mobileS.rowArrow}
                  />
                </div>
              </div>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.flightSeatNumber.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
                    placeholder={t('fields.flightSeatNumber.placeholder')}
                    value={flightSeatNumber}
                    onChange={(e) => setFlightSeatNumber(e.target.value)}
                  />
                </div>
              </div>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.gateNumber.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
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
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.trainingDuration.label')}</span>
                <div className={mobileS.formValue}>
                  <span className={`cnBodyM ${mobileS.formValueText}`}>{trainingDuration}</span>
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-schedule-chevrons.svg"
                    color="var(--icon-primary)"
                    className={mobileS.rowArrow}
                  />
                </div>
              </div>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.heartRateRange.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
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
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.trainNumber.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
                    placeholder={t('common.enterPlaceholder')}
                    value={trainNumber}
                    onChange={(e) => setTrainNumber(e.target.value)}
                  />
                </div>
              </div>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.departureStation.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
                    placeholder={t('common.enterPlaceholder')}
                    value={departureStation}
                    onChange={(e) => setDepartureStation(e.target.value)}
                  />
                </div>
              </div>
              <div className={mobileS.divider} />
              <div className={mobileS.formRow}>
                <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.arrivalStation.label')}</span>
                <div className={mobileS.formValue}>
                  <input
                    type="text"
                    className={`cnBodyM ${mobileS.formValueInput}`}
                    placeholder={t('common.enterPlaceholder')}
                    value={arrivalStation}
                    onChange={(e) => setArrivalStation(e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          <div className={mobileS.divider} />

          <div className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.startTime')}</span>
            <div className={mobileS.formValue}>
              <div
                className={`${mobileS.timeSelector} ${expandType === 'startDate' ? mobileS.active : ''}`}
                onClick={() => toggleExpand('startDate')}
              >
                <span className={`cnBodyM ${mobileS.timePill}`}>{formatDateFull(startDate)}</span>
              </div>
              <div
                className={`${mobileS.timeSelector} ${expandType === 'startTime' ? mobileS.active : ''}`}
                onClick={() => toggleExpand('startTime')}
              >
                <span className={`cnBodyM ${mobileS.timePill}`}>{formatTimeDisplay(startTime)}</span>
              </div>
            </div>
          </div>

          <div className={mobileS.divider} />

          {(expandType === 'startDate' || expandType === 'startTime') && (
            <>
              <div className={mobileS.inlineExpandWrapper}>
                {expandType === 'startDate' && (
                  <HojoCalendarMonth
                    value={startDate}
                    onSelect={handleDateSelect}
                    enableYearMonthPicker
                  />
                )}
                {expandType === 'startTime' && (
                  <PickerView columns={timeColumns} value={startTime} onChange={handleTimeChange} />
                )}
              </div>
              <div className={mobileS.divider} />
            </>
          )}

          <div className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.endTime')}</span>
            <div className={mobileS.formValue}>
              <div
                className={`${mobileS.timeSelector} ${expandType === 'endDate' ? mobileS.active : ''}`}
                onClick={() => toggleExpand('endDate')}
              >
                <span className={`cnBodyM ${mobileS.timePill}`}>{formatDateFull(endDate)}</span>
              </div>
              <div
                className={`${mobileS.timeSelector} ${expandType === 'endTime' ? mobileS.active : ''}`}
                onClick={() => toggleExpand('endTime')}
              >
                <span className={`cnBodyM ${mobileS.timePill}`}>{formatTimeDisplay(endTime)}</span>
              </div>
            </div>
          </div>

          {(expandType === 'endDate' || expandType === 'endTime') && (
            <div className={mobileS.inlineExpandWrapper}>
              {expandType === 'endDate' && (
                <HojoCalendarMonth
                  value={endDate}
                  onSelect={handleDateSelect}
                  disabledDate={(date) => date < startDate}
                  enableYearMonthPicker
                />
              )}
              {expandType === 'endTime' && (
                <PickerView columns={timeColumns} value={endTime} onChange={handleTimeChange} />
              )}
            </div>
          )}
        </div>

        {/* 重复 + 提醒 */}
        <div className={mobileS.formCard}>
          <div className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.repeat')}</span>
            <div className={mobileS.formValue}>
              <span className={`cnBodyM ${mobileS.formValueText}`}>{currentRepeat.name}</span>
              <HojoRemoteSvgIcon
                url="/assets/pa/icon/system/system-schedule-chevrons.svg"
                color="var(--icon-primary)"
                className={mobileS.rowArrow}
              />
            </div>
          </div>
          <div className={mobileS.divider} />
          <div className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.remind')}</span>
            <div className={mobileS.formValue}>
              <span className={`cnBodyM ${mobileS.formValueText}`}>{currentRemind.name}</span>
              <HojoRemoteSvgIcon
                url="/assets/pa/icon/system/system-schedule-chevrons.svg"
                color="var(--icon-primary)"
                className={mobileS.rowArrow}
              />
            </div>
          </div>
        </div>

        {/* AI 动态建议 */}
        <div className={mobileS.formCard}>
          <div className={mobileS.aiSuggestionRow}>
            <div className={mobileS.aiSuggestionLeft}>
              <div className={mobileS.aiSuggestionTitleRow}>
                <img src="/assets/focus/icon-ai-14px.svg" alt="" className={mobileS.aiSuggestionIcon} aria-hidden />
                <span className={`cnBodyM ${mobileS.aiSuggestionTitle}`}>{t('aiSuggestion.title')}</span>
              </div>
              <p className={`cnBodyS ${mobileS.aiSuggestionDesc}`}>{t('aiSuggestion.description')}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={aiSuggestion}
              className={`${mobileS.toggle} ${aiSuggestion ? mobileS.toggleOn : ''}`}
              onClick={() => setAiSuggestion((v) => !v)}
            >
              <span className={mobileS.toggleThumb} />
            </button>
          </div>
        </div>

        {/* 参与人 + 位置信息 */}
        <div className={mobileS.formCard}>
          <div className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.participants.label')}</span>
            <div className={mobileS.formValue}>
              <input
                type="text"
                className={`cnBodyM ${mobileS.formValueInput}`}
                placeholder={t('common.enterPlaceholder')}
                value={participants}
                onChange={(e) => setParticipants(e.target.value)}
              />
            </div>
          </div>
          <div className={mobileS.divider} />
          <div className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.location.label')}</span>
            <div className={mobileS.formValue}>
              <input
                type="text"
                className={`cnBodyM ${mobileS.formValueInput}`}
                placeholder={t('common.enterPlaceholder')}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* 备注 */}
        <div className={mobileS.formCard}>
          <div className={mobileS.noteSection}>
            <textarea
              className={`cnBodyM ${mobileS.noteInput}`}
              placeholder={t('fields.note.placeholder')}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={200}
            />
            <button type="button" className={mobileS.addAttachmentBtn}>
              <HojoRemoteSvgIcon
                url="/assets/pa/icon/system/system-schedule-add-attachment.svg"
                color="var(--icon-primary)"
                className={mobileS.addAttachmentIcon}
              />
              <span className={`cnBodyS ${mobileS.addAttachmentText}`}>{t('actions.addAttachment')}</span>
            </button>
          </div>
        </div>
      </div>
      <div className={s.drawerFooter}>
        <Button type="primary" block size="large" className={`cnHeadlineXsStrong ${s.drawerSubmitButton}`} onClick={onSubmit}>
          {t('actions.done')}
        </Button>
      </div>
    </>
  );
}

function ScheduleQuickCreatePanel({
  initialValues,
  position,
  onClose,
  onSubmit,
  onExpand,
}: {
  initialValues: ScheduleCreateInitialValues;
  position: QuickCreatePanelPosition;
  onClose: () => void;
  onSubmit: (values: ScheduleCreateInitialValues) => void;
  onExpand: (values: ScheduleCreateInitialValues) => void;
}) {
  const { t } = useTranslation('schedule-create');
  const panelRef = useRef<HTMLDivElement>(null);
  const [title, setTitle] = useState(initialValues.title ?? '');
  const [scheduleType, setScheduleType] = useState(initialValues.scheduleType ?? 'normal');
  const [repeat, setRepeat] = useState(initialValues.repeat ?? 'none');
  const [remind, setRemind] = useState(initialValues.remind ?? 'none');
  const [participants, setParticipants] = useState(initialValues.participants ?? '');
  const [location, setLocation] = useState(initialValues.location ?? '');

  const currentType = SCHEDULE_TYPES.find((type) => type.id === scheduleType) ?? SCHEDULE_TYPES[0];
  const dateLocale = getDateFnsLocale();
  const formatDateFull = (date: Date) => format(date, t('dateFormats.full'), { locale: dateLocale });
  const formatTimeDisplay = (date: Date) => dayjs(date).format('HH:mm');
  const currentValues = useMemo<ScheduleCreateInitialValues>(() => ({
    ...initialValues,
    title,
    scheduleType,
    repeat,
    remind,
    participants,
    location,
  }), [initialValues, title, scheduleType, repeat, remind, participants, location]);

  useEffect(() => {
    const handleMouseDown = (event: MouseEvent) => {
      if (!panelRef.current?.contains(event.target as Node)) {
        onClose();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
      if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
        onSubmit(currentValues);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentValues, onClose, onSubmit]);

  return (
    <div
      ref={panelRef}
      className={s.quickCreatePanel}
      style={{ left: position.left, top: position.top }}
      role="dialog"
      aria-label={t('pageTitle')}
    >
      <div className={s.quickCreateHeader}>
        <div className={s.quickCreateActions}>
          <button type="button" className={s.quickCreateIconButton} onClick={() => onExpand(currentValues)} aria-label={t('pageTitle')}>
            <HojoRemoteSvgIcon
              url="/assets/pa/icon/system/system-landscape.svg"
              color="var(--icon-primary)"
              className={s.quickCreateIcon}
            />
          </button>
          <button type="button" className={s.quickCreateIconButton} onClick={onClose} aria-label={t('actions.close')}>
            <HojoRemoteSvgIcon
              url="/assets/pa/icon/system/system-close-outline.svg"
              color="var(--icon-primary)"
              className={s.quickCreateIcon}
            />
          </button>
        </div>
      </div>

      <div className={s.quickCreateRows}>
        <div className={`${mobileS.formCard} ${s.quickCreateFormCard}`}>
          <div className={`${mobileS.formRow} ${s.quickCreateTitleRow}`}>
            <input
              type="text"
              className={`cnBodyM ${mobileS.formValueInput} ${s.quickCreateTitleInput}`}
              placeholder={t('common.enterPlaceholder')}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={30}
              autoFocus
            />
            <div className={s.quickCreateTitleIconWrap}>
              <img src={currentType.icon} alt="" className={s.quickCreateTitleIcon} aria-hidden />
            </div>
          </div>
        </div>

        <div className={`${mobileS.formCard} ${s.quickCreateFormCard}`}>
          <label className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.scheduleType')}</span>
            <span className={`${mobileS.formValue} ${s.quickCreateSelectValue}`}>
              <select
                className={`cnBodyM ${mobileS.typeText} ${s.quickCreateInlineSelect}`}
                value={scheduleType}
                onChange={(event) => setScheduleType(event.target.value)}
              >
                {SCHEDULE_TYPES.map((type) => (
                  <option key={type.id} value={type.id}>{t(`scheduleTypes.${type.id}.name`)}</option>
                ))}
              </select>
              <HojoRemoteSvgIcon
                url="/assets/pa/icon/system/system-schedule-chevrons.svg"
                color="var(--icon-primary)"
                className={mobileS.rowArrow}
              />
            </span>
          </label>

          <div className={mobileS.divider} />

          <div className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.startTime')}</span>
            <span className={mobileS.formValue}>
              <span className={`cnBodyM ${mobileS.timePill}`}>{formatDateFull(initialValues.start)}</span>
              <span className={`cnBodyM ${mobileS.timePill}`}>{formatTimeDisplay(initialValues.start)}</span>
            </span>
          </div>

          <div className={mobileS.divider} />

          <div className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.endTime')}</span>
            <span className={mobileS.formValue}>
              <span className={`cnBodyM ${mobileS.timePill}`}>{formatDateFull(initialValues.end)}</span>
              <span className={`cnBodyM ${mobileS.timePill}`}>{formatTimeDisplay(initialValues.end)}</span>
            </span>
          </div>
        </div>

        <div className={`${mobileS.formCard} ${s.quickCreateFormCard}`}>
          <label className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.repeat')}</span>
            <span className={`${mobileS.formValue} ${s.quickCreateSelectValue}`}>
              <select className={`cnBodyM ${mobileS.formValueText} ${s.quickCreateInlineSelect}`} value={repeat} onChange={(event) => setRepeat(event.target.value)}>
                {REPEAT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>{option.name}</option>
                ))}
              </select>
              <HojoRemoteSvgIcon
                url="/assets/pa/icon/system/system-schedule-chevrons.svg"
                color="var(--icon-primary)"
                className={mobileS.rowArrow}
              />
            </span>
          </label>

          <div className={mobileS.divider} />

          <label className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.remind')}</span>
            <span className={`${mobileS.formValue} ${s.quickCreateSelectValue}`}>
              <select className={`cnBodyM ${mobileS.formValueText} ${s.quickCreateInlineSelect}`} value={remind} onChange={(event) => setRemind(event.target.value)}>
                {REMIND_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>{option.name}</option>
                ))}
              </select>
              <HojoRemoteSvgIcon
                url="/assets/pa/icon/system/system-schedule-chevrons.svg"
                color="var(--icon-primary)"
                className={mobileS.rowArrow}
              />
            </span>
          </label>
        </div>

        <div className={`${mobileS.formCard} ${s.quickCreateFormCard}`}>
          <label className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.participants.label')}</span>
            <span className={mobileS.formValue}>
              <input
                type="text"
                className={`cnBodyM ${mobileS.formValueInput} ${s.quickCreateFormInput}`}
                placeholder={t('common.enterPlaceholder')}
                value={participants}
                onChange={(event) => setParticipants(event.target.value)}
              />
            </span>
          </label>

          <div className={mobileS.divider} />

          <label className={mobileS.formRow}>
            <span className={`cnBodyM ${mobileS.formLabel}`}>{t('fields.location.label')}</span>
            <span className={mobileS.formValue}>
              <input
                type="text"
                className={`cnBodyM ${mobileS.formValueInput} ${s.quickCreateFormInput}`}
                placeholder={t('common.enterPlaceholder')}
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </span>
          </label>
        </div>
      </div>

      <div className={s.quickCreateFooter}>
        <Button type="primary" block className={`cnHeadlineXxsStrong ${s.quickCreateSubmitButton}`} onClick={() => onSubmit(currentValues)}>
          {t('actions.done')}
        </Button>
      </div>
    </div>
  );
}

function ScheduleDetailDrawerBody({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation('calendar-main');
  const focusItems = t('detail.focusItems', { returnObjects: true }) as Array<{ title: string; desc: string }>;
  const attachments = [
    `${DETAIL_ASSET_BASE}/raw-3.png`,
    '',
    `${DETAIL_ASSET_BASE}/raw-4.png`,
    '',
    `${DETAIL_ASSET_BASE}/raw-3.png`,
    `${DETAIL_ASSET_BASE}/raw-4.png`,
    '',
  ];

  return (
    <>
      <div className={s.drawerHeader}>
        <h1 className={`cnHeadlineMsStrong ${s.drawerTitle}`}>{t('detail.drawerTitle')}</h1>
        <button className={s.drawerCloseBtn} onClick={onClose} aria-label={t('detail.close')}>
          <HojoRemoteSvgIcon
            url="/assets/pa/icon/system/system-close-outline.svg"
            color="var(--icon-primary)"
            className={s.drawerCloseIcon}
          />
        </button>
      </div>
      <div className={s.detailContent}>
        <section className={s.detailHero}>
          <img className={s.detailTypeIcon} src="/assets/focus/schedule-cards/sports-title-icon.svg" alt="" aria-hidden />
          <h2 className={`cnHeadlineSStrong ${s.detailTitle}`}>{t('detail.title')}</h2>
          <p className={`cnBodyMTight ${s.detailTime}`}>{t('detail.time')}</p>
          <p className={`cnBodyMTight ${s.detailLink}`}>
            <span>{t('detail.meetingLinkLabel')}</span>
            <a href="https://vc.feishu.cn/j/148300371" target="_blank" rel="noreferrer">
              https://vc.feishu.cn/j/148300371
            </a>
          </p>
        </section>

        <section className={s.briefCard}>
          <span className={`cnBodyXs ${s.importantTag}`}>{t('detail.important')}</span>
          <p className={`cnBodyMTight ${s.briefMeta}`}>{t('detail.briefMeta')}</p>
          <h3 className={`cnHeadlineCustom ${s.briefTitle}`}>{t('detail.briefTitle')}</h3>

          <div className={s.goalCard}>
            <p className={`cnBodyS ${s.goalLabel}`}>{t('detail.goalLabel')}</p>
            <p className={`cnHeadlineMsStrong ${s.goalTitle}`}>{t('detail.goalTitle')}</p>
            <p className={`cnBodyM ${s.goalDesc}`}>{t('detail.goalDesc')}</p>
          </div>

          <div className={s.focusCard}>
            {focusItems.map((item, index) => (
              <React.Fragment key={item.title}>
                <div className={s.focusItem}>
                  <p className={`cnHeadlineXsStrong ${s.focusTitle}`}>{item.title}</p>
                  <p className={`cnBodyS ${s.focusDesc}`}>{item.desc}</p>
                </div>
                {index < focusItems.length - 1 ? <div className={s.detailDivider} /> : null}
              </React.Fragment>
            ))}
          </div>

          <div className={s.metricGrid}>
            <div className={s.metricCard}>
              <p className={`cnHeadlineCustom ${s.metricValue}`}>3</p>
              <p className={`cnHeadlineXsStrong ${s.metricTitle}`}>{t('detail.riskTitle')}</p>
              <p className={`cnBodyS ${s.metricDesc}`}>{t('detail.riskDesc')}</p>
            </div>
            <div className={s.metricCard}>
              <p className={`cnHeadlineCustom ${s.metricValue}`}>1</p>
              <p className={`cnHeadlineXsStrong ${s.metricTitle}`}>{t('detail.prepTodoTitle')}</p>
              <p className={`cnBodyS ${s.metricDesc}`}>{t('detail.prepTodoDesc')}</p>
            </div>
          </div>

          <button type="button" className={`cnHeadlineMs ${s.fullBriefBtn}`}>{t('detail.fullBrief')}</button>
        </section>

        <section className={s.detailSettingCard}>
          <div className={s.detailSettingRow}>
            <span>{t('detail.repeat')}</span>
            <span>{t('detail.repeatValue')}</span>
          </div>
          <div className={s.detailDivider} />
          <div className={s.detailSettingRow}>
            <span>{t('detail.reminder')}</span>
            <span>{t('detail.reminderValue')}</span>
          </div>
        </section>

        <section className={s.detailSettingCard}>
          <div className={s.detailSettingRow}>
            <span>{t('detail.participants')}</span>
            <span>{t('detail.participantsValue')}</span>
          </div>
          <div className={s.detailDivider} />
          <div className={s.locationRow}>
            <span>{t('detail.location')}</span>
            <span>
              <strong className="cnBodyMTight">{t('detail.locationName')}</strong>
              <small className="cnBodyS">{t('detail.locationAddress')}</small>
            </span>
          </div>
          <img className={s.mapImage} src={`${DETAIL_ASSET_BASE}/raw-1.png`} alt="" decoding="async" />
        </section>

        <section className={s.attachmentCard}>
          <p className={`cnHeadlineMs ${s.entryCode}`}>{t('detail.entryCode')}</p>
          <div className={s.attachmentList}>
            {attachments.map((src, index) => (
              src ? (
                <img
                  // eslint-disable-next-line react/no-array-index-key
                  key={`${src}-${index}`}
                  className={s.attachmentThumb}
                  src={src}
                  alt=""
                  decoding="async"
                />
              ) : (
                // eslint-disable-next-line react/no-array-index-key
                <span key={`file-${index}`} className={s.attachmentFile} aria-hidden>
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-schedule-add-attachment.svg"
                    color="var(--icon-primary)"
                    className={s.attachmentIcon}
                  />
                </span>
              )
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function PrepareDrawerBody({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation('calendar-main');

  return (
    <>
      <div className={s.prepareDrawerHeader}>
        <button className={s.drawerCloseBtn} onClick={onClose} aria-label={t('actions.close')}>
          <HojoRemoteSvgIcon
            url="/assets/pa/icon/system/system-close-outline.svg"
            color="var(--icon-primary)"
            className={s.drawerCloseIcon}
          />
        </button>
      </div>
      <div className={`${s.prepareDrawerContent} ${prepS.pageRoot}`}>
        <div className={s.prepareDrawerInner}>
          <PreMeetingPrepContent />
        </div>
      </div>
    </>
  );
}

export default function DesktopCalendarMainPage() {
  const { t, i18n } = useTranslation('calendar-main');
  const importMessageHostRef = useRef<HTMLDivElement>(null);
  const [messageApi, messageContextHolder] = message.useMessage({
    top: 6,
    getContainer: () => importMessageHostRef.current ?? document.body,
  });
  const fullCalendarLocale = useMemo(
    () => FULLCALENDAR_LOCALES[i18n.language as keyof typeof FULLCALENDAR_LOCALES] ?? enGbLocale,
    [i18n.language],
  );

  const today = dayjs();
  const calendarRef = useRef<FullCalendar>(null);
  const [selectedDate, setSelectedDate] = useState(() => today.startOf('day'));
  const [miniDisplayMonth, setMiniDisplayMonth] = useState(() => today.startOf('month'));
  const monday = getMonday(selectedDate);
  const sunday = monday.add(6, 'day');
  const weekdaysLong = t('weekdaysLong').split(',');
  const weekRangeLabel = `${monday.format(t('formats.rangeStart'))} - ${sunday.format(t('formats.rangeEnd'))}`;

  // 抽屉开关
  const mainRef = useRef<HTMLElement>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isPrepareOpen, setIsPrepareOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isQuickCreateOpen, setIsQuickCreateOpen] = useState(false);
  const [importLoadingAnimationData, setImportLoadingAnimationData] = useState<unknown>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [quickInitialValues, setQuickInitialValues] = useState<ScheduleCreateInitialValues>(() => ({
    start: today.hour(15).minute(0).second(0).millisecond(0).toDate(),
    end: today.hour(15).minute(30).second(0).millisecond(0).toDate(),
  }));
  const [quickCreatePosition, setQuickCreatePosition] = useState<QuickCreatePanelPosition>({ left: 32, top: 96 });
  const [createInitialValues, setCreateInitialValues] = useState<ScheduleCreateInitialValues>(() => ({
    start: today.hour(15).minute(0).second(0).millisecond(0).toDate(),
    end: today.hour(15).minute(30).second(0).millisecond(0).toDate(),
  }));
  const lastDateClickRef = useRef<{ dateKey: string; time: number } | null>(null);
  const dateClickResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const importLoadingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch(IMPORT_CALENDAR_LOADING_LOTTIE_PATH)
      .then((res) => {
        if (!res.ok) {
          throw new Error(String(res.status));
        }
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          setImportLoadingAnimationData(json);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncReducedMotion = () => setPrefersReducedMotion(motionQuery.matches);
    syncReducedMotion();
    motionQuery.addEventListener('change', syncReducedMotion);

    return () => {
      motionQuery.removeEventListener('change', syncReducedMotion);
    };
  }, []);

  useEffect(() => () => {
    if (dateClickResetTimerRef.current) {
      clearTimeout(dateClickResetTimerRef.current);
    }
    if (importLoadingTimerRef.current) {
      clearTimeout(importLoadingTimerRef.current);
    }
    messageApi.destroy(IMPORT_CALENDAR_LOADING_KEY);
  }, [messageApi]);

  useEffect(() => {
    const mainElement = mainRef.current;
    if (!mainElement) return undefined;

    let frameId = 0;
    let settleTimerId = 0;
    const updateCalendarSize = () => {
      const calendarApi = calendarRef.current?.getApi();
      calendarApi?.updateSize();
    };

    const syncCalendarSize = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
      }
      if (settleTimerId) {
        window.clearTimeout(settleTimerId);
      }
      frameId = requestAnimationFrame(() => {
        updateCalendarSize();
      });
      settleTimerId = window.setTimeout(updateCalendarSize, 240);
    };

    syncCalendarSize();
    window.addEventListener('resize', syncCalendarSize);

    if (typeof ResizeObserver === 'undefined') {
      return () => {
        window.removeEventListener('resize', syncCalendarSize);
        if (frameId) cancelAnimationFrame(frameId);
        if (settleTimerId) window.clearTimeout(settleTimerId);
      };
    }

    const resizeObserver = new ResizeObserver(syncCalendarSize);
    resizeObserver.observe(mainElement);

    return () => {
      window.removeEventListener('resize', syncCalendarSize);
      resizeObserver.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
      if (settleTimerId) window.clearTimeout(settleTimerId);
    };
  }, []);

  const getDefaultCreateInitialValues = (): ScheduleCreateInitialValues => ({
    start: today.hour(15).minute(0).second(0).millisecond(0).toDate(),
    end: today.hour(15).minute(30).second(0).millisecond(0).toDate(),
  });

  const getQuickCreatePosition = (event: MouseEvent): QuickCreatePanelPosition => {
    const mainRect = mainRef.current?.getBoundingClientRect();
    if (!mainRect) return { left: 32, top: 96 };

    const relativeLeft = event.clientX - mainRect.left + 12;
    const relativeTop = event.clientY - mainRect.top + 12;
    const maxLeft = Math.max(16, mainRect.width - QUICK_CREATE_PANEL_WIDTH - 16);
    const maxTop = Math.max(16, mainRect.height - QUICK_CREATE_PANEL_HEIGHT - 16);

    return {
      left: Math.min(Math.max(relativeLeft, 16), maxLeft),
      top: Math.min(Math.max(relativeTop, 16), maxTop),
    };
  };

  const openCreateDrawer = (initialValues?: ScheduleCreateInitialValues) => {
    setCreateInitialValues(initialValues ?? getDefaultCreateInitialValues());
    setIsQuickCreateOpen(false);
    setIsDetailOpen(false);
    setIsPrepareOpen(false);
    setIsClosing(false);
    setIsCreateOpen(true);
  };

  const openQuickCreatePanel = (initialValues: ScheduleCreateInitialValues, event: MouseEvent) => {
    setQuickInitialValues(initialValues);
    setQuickCreatePosition(getQuickCreatePosition(event));
    setIsCreateOpen(false);
    setIsDetailOpen(false);
    setIsPrepareOpen(false);
    setIsClosing(false);
    setIsQuickCreateOpen(true);
  };

  const openDetailDrawer = () => {
    setIsCreateOpen(false);
    setIsPrepareOpen(false);
    setIsQuickCreateOpen(false);
    setIsClosing(false);
    setIsDetailOpen(true);
  };

  const openPrepareDrawer = () => {
    setIsCreateOpen(false);
    setIsDetailOpen(false);
    setIsQuickCreateOpen(false);
    setIsClosing(false);
    setIsPrepareOpen(true);
  };

  const handleMiniDateSelect = (date: Dayjs) => {
    const nextDate = date.startOf('day');
    setSelectedDate(nextDate);
    setMiniDisplayMonth(nextDate.startOf('month'));
    setIsQuickCreateOpen(false);
    calendarRef.current?.getApi().gotoDate(nextDate.toDate());
  };

  const handleCalendarSelect = (arg: DateSelectArg) => {
    setSelectedDate(dayjs(arg.start).startOf('day'));
    setMiniDisplayMonth(dayjs(arg.start).startOf('month'));
    setIsQuickCreateOpen(false);
    openCreateDrawer({ start: arg.start, end: arg.end });
    arg.view.calendar.unselect();
  };

  const handleDateClick = (arg: DateClickArg) => {
    const clickedDate = dayjs(arg.date);
    setSelectedDate(clickedDate.startOf('day'));
    setMiniDisplayMonth(clickedDate.startOf('month'));
    const dateKey = clickedDate.format('YYYY-MM-DDTHH:mm');
    const now = Date.now();
    const lastClick = lastDateClickRef.current;
    const isDoubleClick = lastClick?.dateKey === dateKey && now - lastClick.time <= DOUBLE_CLICK_INTERVAL_MS;

    if (dateClickResetTimerRef.current) {
      clearTimeout(dateClickResetTimerRef.current);
      dateClickResetTimerRef.current = null;
    }

    if (isDoubleClick) {
      lastDateClickRef.current = null;
      openQuickCreatePanel({
        start: arg.date,
        end: dayjs(arg.date).add(30, 'minute').toDate(),
      }, arg.jsEvent as MouseEvent);
      return;
    }

    lastDateClickRef.current = { dateKey, time: now };
    dateClickResetTimerRef.current = setTimeout(() => {
      lastDateClickRef.current = null;
      dateClickResetTimerRef.current = null;
    }, DOUBLE_CLICK_INTERVAL_MS);
  };

  const handleCloseDrawer = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsCreateOpen(false);
      setIsDetailOpen(false);
      setIsPrepareOpen(false);
      setIsClosing(false);
    }, 350);
  };

  const handleSubmitDrawer = () => {
    // eslint-disable-next-line no-console
    console.log('[desktop calendar-main] schedule submitted from drawer');
    handleCloseDrawer();
  };

  const handleSubmitQuickCreate = (values: ScheduleCreateInitialValues) => {
    setQuickInitialValues(values);
    setIsQuickCreateOpen(false);
    // eslint-disable-next-line no-console
    console.log('[desktop calendar-main] schedule submitted from quick panel', values);
  };

  const handleExpandQuickCreate = (values: ScheduleCreateInitialValues) => {
    openCreateDrawer(values);
  };

  const handleImportCalendar = () => {
    if (importLoadingTimerRef.current) {
      clearTimeout(importLoadingTimerRef.current);
    }

    messageApi.open({
      key: IMPORT_CALENDAR_LOADING_KEY,
      type: 'loading',
      duration: 0,
      className: s.importCalendarLoadingMessage,
      icon: (
        <ImportCalendarLoadingIcon
          animationData={importLoadingAnimationData}
          className={s.importCalendarLoadingIcon}
          reduceMotion={prefersReducedMotion}
        />
      ),
      content: (
        <span className={`cnBodyS ${s.importCalendarLoadingText}`}>
          {t('actions.importCalendarLoading')}
        </span>
      ),
    });

    importLoadingTimerRef.current = setTimeout(() => {
      messageApi.open({
        key: IMPORT_CALENDAR_LOADING_KEY,
        type: 'success',
        duration: 2,
        className: `${s.importCalendarLoadingMessage} ${s.importCalendarSuccessMessage}`,
        icon: (
          <HojoRemoteSvgIcon
            url={IMPORT_CALENDAR_SUCCESS_ICON}
            color="var(--icon-primary)"
            className={s.importCalendarSuccessIcon}
          />
        ),
        content: (
          <span className={`cnBodyS ${s.importCalendarSuccessText}`}>
            {t('actions.importCalendarSuccess')}
          </span>
        ),
      });
      importLoadingTimerRef.current = null;
    }, 1000);
  };

  const handleEventClick = (arg: EventClickArg) => {
    arg.jsEvent.preventDefault();
    openDetailDrawer();
  };

  /** 按设计稿的本周相对分布生成静态日程；今天固定一条 14:00-15:00 保证当前时间线视觉 */
  const events = useMemo(() => {
    const day = (offset: number) => monday.add(offset, 'day').format('YYYY-MM-DD');
    const kindOf = (kind: EventKind) => ({ kind });
    return [
      { id: 'allday-trip', title: t('events.allDayTrip'), start: day(4), end: day(6), allDay: true, extendedProps: kindOf('normal') },
      { id: 'review', title: t('events.productReview'), start: `${day(0)}T09:30:00`, end: `${day(0)}T10:30:00`, extendedProps: kindOf('normal') },
      { id: 'visit', title: t('events.clientVisit'), start: `${day(2)}T11:00:00`, end: `${day(2)}T12:00:00`, extendedProps: kindOf('normal') },
      { id: 'weekly', title: t('events.teamWeekly'), start: `${day(3)}T15:30:00`, end: `${day(3)}T16:30:00`, extendedProps: kindOf('normal') },
      { id: 'sync-conflict', title: t('events.designSync'), start: `${day(4)}T14:00:00`, end: `${day(4)}T15:00:00`, extendedProps: kindOf('conflict') },
      { id: 'monthly', title: t('events.monthlyMeeting'), start: `${day(4)}T14:00:00`, end: `${day(4)}T15:00:00`, extendedProps: kindOf('conflict') },
      { id: 'focus', title: t('events.focusTime'), start: `${day(4)}T16:00:00`, end: `${day(4)}T18:00:00`, extendedProps: kindOf('focus') },
      { id: 'sync-today', title: t('events.designSync'), start: `${today.format('YYYY-MM-DD')}T14:00:00`, end: `${today.format('YYYY-MM-DD')}T15:00:00`, extendedProps: kindOf('normal') },
    ];
  }, [monday, t, today]);

  const renderDayHeader = (arg: DayHeaderContentArg) => {
    const date = dayjs(arg.date);
    const weekdayLabel = weekdaysLong[(date.day() + 6) % 7];
    return (
      <span className={`${s.dayHeader} ${arg.isToday ? s.dayHeaderToday : ''}`}>
        <span className={`cnBodyS ${s.dayHeaderWeekday}`}>{weekdayLabel}</span>
        <span className={`${arg.isToday ? 'cnHeadlineXsStrong' : 'cnBodyMTight'} ${s.dayHeaderDate}`}>{date.date()}</span>
      </span>
    );
  };

  const renderEvent = (arg: EventContentArg) => {
    const start = arg.event.start ? dayjs(arg.event.start).format('HH:mm') : '';
    const end = arg.event.end ? dayjs(arg.event.end).format('HH:mm') : '';
    return (
      <span className={s.eventInner}>
        <span className={`cnHeadlineXxsStrong ${s.eventTitle}`}>{arg.event.title}</span>
        {!arg.event.allDay && <span className={`cnBodyXs ${s.eventTime}`}>{`${start}-${end}`}</span>}
      </span>
    );
  };

  return (
    <DesktopFrameworkShell
      className={s.calendarShell}
      mainClassName={s.calendarPage}
      defaultSidebarCollapsed
      defaultActiveNavIndex={5}
      defaultActiveHistoryIndex={null}
    >
      <div ref={importMessageHostRef} className={s.importCalendarMessageHost} />
      {messageContextHolder}
      <div className={s.layout}>
        <main className={`${s.main} ${isQuickCreateOpen ? s.mainQuickCreateOpen : ''}`} ref={mainRef}>
          <header className={s.header}>
            <div className={s.headerTitles}>
              <h1 className={`cnHeadlineMStrong ${s.title}`}>{t('title')}</h1>
              <p className={`cnBodyS ${s.weekRange}`}>{weekRangeLabel}</p>
            </div>
            <div className={s.headerActions}>
              <Button className={`cnBodyS ${s.headerLineButton}`}>{t('actions.today')}</Button>
              <Button
                className={`cnBodyS ${s.headerLineButton}`}
                onClick={handleImportCalendar}
                icon={(
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-calendar.svg"
                    color="var(--icon-primary)"
                    className={s.headerButtonIcon}
                  />
                )}
              >
                {t('actions.importCalendar')}
              </Button>
              <Button
                type="primary"
                className={`cnHeadlineXxsStrong ${s.headerPrimaryButton}`}
                icon={(
                  <HojoRemoteSvgIcon
                    url="/assets/pa/icon/system/system-schedule-add-attachment.svg"
                    color="var(--icon-inverse)"
                    className={s.headerButtonIcon}
                  />
                )}
                onClick={() => openCreateDrawer()}
              >
                {t('actions.create')}
              </Button>
            </div>
          </header>

          <section className={s.weekCard}>
            <FullCalendar
              key={i18n.language}
              ref={calendarRef}
              plugins={[timeGridPlugin, interactionPlugin]}
              initialView="timeGridWeek"
              headerToolbar={false}
              firstDay={0}
              allDaySlot
              allDayContent={() => <span className={`cnBodyXs ${s.axisLabel}`}>{t('allDay')}</span>}
              slotMinTime="00:00:00"
              slotMaxTime="24:00:00"
              scrollTime={`${Math.max(GRID_START_HOUR, dayjs().hour() - 2)}:00:00`}
              slotDuration="00:30:00"
              slotLabelInterval="01:00:00"
              slotLabelFormat={{ hour: '2-digit', minute: '2-digit', hour12: false }}
              nowIndicator
              nowIndicatorContent={(arg) =>
                (arg.isAxis ? <span className={`cnBodyXs ${s.nowLabel}`}>{dayjs().format('HH:mm')}</span> : null)}
              nowIndicatorDidMount={fixNowIndicatorPosition}
              eventDidMount={fixEventPosition}
              eventClick={handleEventClick}
              editable={false}
              selectable
              selectMirror
              selectMinDistance={4}
              select={handleCalendarSelect}
              dateClick={handleDateClick}
              expandRows={false}
              height="100%"
              dayHeaderContent={renderDayHeader}
              eventContent={renderEvent}
              eventClassNames={(arg) => [`cal-event-${(arg.event.extendedProps?.kind as EventKind) ?? 'normal'}`]}
              events={events}
              locale={fullCalendarLocale}
            />
          </section>

          {isQuickCreateOpen && (
            <ScheduleQuickCreatePanel
              key={`${quickInitialValues.start.toISOString()}-${quickInitialValues.end.toISOString()}`}
              initialValues={quickInitialValues}
              position={quickCreatePosition}
              onClose={() => setIsQuickCreateOpen(false)}
              onSubmit={handleSubmitQuickCreate}
              onExpand={handleExpandQuickCreate}
            />
          )}
        </main>

        <aside className={s.sidePanel}>
          <HojoCalendarMonth
            value={selectedDate.toDate()}
            month={miniDisplayMonth.toDate()}
            highlightSelectedWeek
            enableYearMonthPicker
            showOutsideDays
            onSelect={(date) => handleMiniDateSelect(dayjs(date))}
            onMonthChange={(month) => setMiniDisplayMonth(dayjs(month))}
            className={s.miniCalendar}
          />
          <AiPanel nextMeetingTitle={t('events.teamWeekly')} onPrepare={openPrepareDrawer} />
        </aside>

        {/* 右侧创建日程抽屉(覆盖在 main 之上) */}
        {isCreateOpen && (
          <aside
            className={`${s.createDrawer} ${isClosing ? s.createDrawerClosing : ''}`}
            aria-label={t('actions.create')}
          >
            <ScheduleCreateDrawerBody
              key={`${createInitialValues.start.toISOString()}-${createInitialValues.end.toISOString()}`}
              initialValues={createInitialValues}
              onClose={handleCloseDrawer}
              onSubmit={handleSubmitDrawer}
            />
          </aside>
        )}

        {isDetailOpen && (
          <aside
            className={`${s.createDrawer} ${isClosing ? s.createDrawerClosing : ''}`}
            aria-label={t('detail.drawerTitle')}
          >
            <ScheduleDetailDrawerBody onClose={handleCloseDrawer} />
          </aside>
        )}

        {isPrepareOpen && (
          <aside
            className={`${s.prepareDrawer} ${isClosing ? s.prepareDrawerClosing : ''}`}
            aria-label={t('ai.prepTitle')}
          >
            <PrepareDrawerBody onClose={handleCloseDrawer} />
          </aside>
        )}
      </div>
    </DesktopFrameworkShell>
  );
}

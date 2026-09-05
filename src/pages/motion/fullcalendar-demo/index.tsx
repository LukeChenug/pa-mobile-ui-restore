import React, { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Modal, Input, DatePicker, TimePicker, Button, Space, Radio } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import type { Dayjs } from 'dayjs';
import dayjs from 'dayjs';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import enGbLocale from '@fullcalendar/core/locales/en-gb';
import esLocale from '@fullcalendar/core/locales/es';
import frLocale from '@fullcalendar/core/locales/fr';
import jaLocale from '@fullcalendar/core/locales/ja';
import zhCnLocale from '@fullcalendar/core/locales/zh-cn';
import zhTwLocale from '@fullcalendar/core/locales/zh-tw';
import type { DateSelectArg, EventClickArg, EventContentArg } from '@fullcalendar/core';

import showHojoMessage from '@/components/ui/HojoMessage';
import i18nConfig from '@/i18n/i18next-config';
import s from './index.module.less';

// 事件类型定义
interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end?: string;
  backgroundColor?: string;
  borderColor?: string;
  extendedProps?: {
    description?: string;
    eventType?: 'normal' | 'focus' | 'conflict' | 'ai-suggestion'; // 事件类型
    aiSuggestion?: string; // AI 建议内容（对于 ai-suggestion 类型，这是唯一显示的内容）
  };
}

const FULLCALENDAR_LOCALES = {
  'en-US': enGbLocale,
  'zh-CN': zhCnLocale,
  'zh-HK': zhTwLocale,
  'es-ES': esLocale,
  'fr-FR': frLocale,
  'ja-JP': jaLocale,
} as const;

export function pageConfig() {
  return {
    title: i18nConfig.t('pageTitle', { ns: 'fullcalendar-demo' }),
  };
}

export default function FullCalendarDemoPage() {
  const { t, i18n } = useTranslation('fullcalendar-demo');
  const calendarRef = useRef<FullCalendar>(null);
  const fullCalendarLocale = useMemo(
    () => FULLCALENDAR_LOCALES[i18n.language as keyof typeof FULLCALENDAR_LOCALES] ?? enGbLocale,
    [i18n.language],
  );

  // 使用当前日期
  const today = dayjs().format('YYYY-MM-DD');

  const [events, setEvents] = useState<CalendarEvent[]>(() => [
    // 普通事件
    {
      id: '1',
      title: t('events.morningStandup.title'),
      start: `${today}T09:00:00`,
      end: `${today}T09:30:00`,
      backgroundColor: '#F9F9F9',
      borderColor: '#EDEDED',
      extendedProps: {
        eventType: 'normal',
      },
    },
    {
      id: '2',
      title: t('events.projectReview.title'),
      start: `${today}T14:00:00`,
      end: `${today}T16:00:00`,
      backgroundColor: '#F9F9F9',
      borderColor: '#EDEDED',
      extendedProps: {
        eventType: 'normal',
        aiSuggestion: t('events.projectReview.aiSuggestion'),
      },
    },
    // Focus 事件
    {
      id: '3',
      title: t('events.deepWork.title'),
      start: `${today}T10:00:00`,
      end: `${today}T11:30:00`,
      backgroundColor: '#EDECE1',
      borderColor: '#EDEDED',
      extendedProps: {
        eventType: 'focus',
        aiSuggestion: t('events.deepWork.aiSuggestion'),
      },
    },
    // 冲突事件
    {
      id: '4',
      title: t('events.urgentMeeting.title'),
      start: `${today}T15:00:00`,
      end: `${today}T15:30:00`,
      backgroundColor: '#FCEDED',
      borderColor: '#F5C1C1',
      extendedProps: {
        eventType: 'conflict',
      },
    },
    // AI日程建议
    {
      id: 'ai-1',
      title: t('events.prepareSleep.title'),
      start: `${today}T22:30:00`,
      end: `${today}T23:00:00`,
      backgroundColor: 'transparent',
      borderColor: '#929191',
      extendedProps: {
        eventType: 'ai-suggestion',
        aiSuggestion: t('events.prepareSleep.aiSuggestion'),
      },
    },
    {
      id: 'ai-2',
      title: t('events.lunchBreak.title'),
      start: `${today}T12:00:00`,
      end: `${today}T13:00:00`,
      backgroundColor: 'transparent',
      borderColor: '#929191',
      extendedProps: {
        eventType: 'ai-suggestion',
        aiSuggestion: t('events.lunchBreak.aiSuggestion'),
      },
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [eventTitle, setEventTitle] = useState('');
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventDate, setNewEventDate] = useState<Dayjs | null>(dayjs());
  const [newEventStartTime, setNewEventStartTime] = useState<Dayjs | null>(dayjs().hour(9).minute(0));
  const [newEventEndTime, setNewEventEndTime] = useState<Dayjs | null>(dayjs().hour(10).minute(0));
  const [selectInfo, setSelectInfo] = useState<DateSelectArg | null>(null);
  const [deleteEventInfo, setDeleteEventInfo] = useState<EventClickArg | null>(null);
  const [currentEvent, setCurrentEvent] = useState<CalendarEvent | null>(null);
  // 编辑表单状态
  const [editEventTitle, setEditEventTitle] = useState('');
  const [editEventDate, setEditEventDate] = useState<Dayjs | null>(null);
  const [editEventStartTime, setEditEventStartTime] = useState<Dayjs | null>(null);
  const [editEventEndTime, setEditEventEndTime] = useState<Dayjs | null>(null);
  const [newEventAiSuggestion, setNewEventAiSuggestion] = useState('');
  const [editEventAiSuggestion, setEditEventAiSuggestion] = useState('');
  const [newEventType, setNewEventType] = useState<'normal' | 'focus' | 'conflict' | 'ai-suggestion'>('normal');
  const [editEventType, setEditEventType] = useState<'normal' | 'focus' | 'conflict' | 'ai-suggestion'>('normal');

  // 选择日期范围
  const handleDateSelect = (selectInfo: DateSelectArg) => {
    setSelectInfo(selectInfo);
    setEventTitle('');
    setIsModalOpen(true);
  };

  // 确认创建事件
  const handleCreateEvent = () => {
    if (!selectInfo || !eventTitle.trim()) {
      return;
    }

    const calendarApi = selectInfo.view.calendar;
    calendarApi.unselect(); // 清除选择

    // 点击日期创建的事件默认为普通事件
    const eventType: 'normal' = 'normal';

    const newEvent: CalendarEvent = {
      id: String(Date.now()),
      title: eventTitle.trim(),
      start: selectInfo.startStr,
      end: selectInfo.endStr,
      backgroundColor: '#E6E6E6',
      borderColor: '#DDDDDD',
      extendedProps: {
        eventType,
        aiSuggestion: undefined,
      },
    };

    // 统一通过 setEvents 更新状态，确保状态同步
    setEvents([...events, newEvent]);

    setIsModalOpen(false);
    setEventTitle('');
    setSelectInfo(null);
  };

  // 取消创建事件
  const handleCancelCreate = () => {
    if (selectInfo) {
      selectInfo.view.calendar.unselect();
    }
    setIsModalOpen(false);
    setEventTitle('');
    setSelectInfo(null);
  };

  // 打开新增日程弹窗
  const handleOpenAddModal = () => {
    setNewEventTitle('');
    setNewEventDate(dayjs());
    setNewEventStartTime(dayjs().hour(9).minute(0));
    setNewEventEndTime(dayjs().hour(10).minute(0));
    setNewEventAiSuggestion('');
    setNewEventType('normal');
    setIsAddModalOpen(true);
  };

  // 确认新增日程
  const handleAddEvent = () => {
    // 表单验证（AI日程建议类型不需要标题）
    if (newEventType !== 'ai-suggestion' && !newEventTitle.trim()) {
      showHojoMessage({ content: t('messages.enterEventTitle') });
      return;
    }

    if (!newEventDate) {
      showHojoMessage({ content: t('messages.selectDate') });
      return;
    }

    if (!newEventStartTime) {
      showHojoMessage({ content: t('messages.selectStartTime') });
      return;
    }

    if (!newEventEndTime) {
      showHojoMessage({ content: t('messages.selectEndTime') });
      return;
    }

    // 组合日期和时间
    const startDateTime = newEventDate
      .hour(newEventStartTime.hour())
      .minute(newEventStartTime.minute())
      .second(0);

    const endDateTime = newEventDate
      .hour(newEventEndTime.hour())
      .minute(newEventEndTime.minute())
      .second(0);

    // 如果结束时间早于开始时间，则结束时间设为第二天
    if (endDateTime.isBefore(startDateTime)) {
      endDateTime.add(1, 'day');
    }

    // 根据用户选择的事件类型设置
    const eventType = newEventType;
    // 计算事件持续时间（分钟）
    const durationMinutes = endDateTime.diff(startDateTime, 'minute');

    // AI日程建议类型：必须要有AI建议内容
    if (eventType === 'ai-suggestion') {
      if (!newEventAiSuggestion.trim()) {
        showHojoMessage({ content: t('messages.enterAiSuggestion') });
        return;
      }

      // 检查互斥逻辑：AI日程建议不能与其他事件在同一时间段共存
      const hasConflict = events.some((event) => {
        const eventStart = dayjs(event.start);
        const eventEnd = event.end ? dayjs(event.end) : eventStart.add(1, 'hour');
        // 检查时间段是否有重叠
        return (
          (startDateTime.isBefore(eventEnd) && endDateTime.isAfter(eventStart)) ||
          (startDateTime.isSame(eventStart) && endDateTime.isSame(eventEnd))
        );
      });

      if (hasConflict) {
        showHojoMessage({ content: t('messages.aiSuggestionConflict') });
        return;
      }

      const newEvent: CalendarEvent = {
        id: String(Date.now()),
        title: newEventAiSuggestion.trim(), // AI日程建议使用AI建议内容作为title（用于FullCalendar显示）
        start: startDateTime.format('YYYY-MM-DDTHH:mm:ss'),
        end: endDateTime.format('YYYY-MM-DDTHH:mm:ss'),
        backgroundColor: 'transparent', // 透明背景
        borderColor: '#929191', // 虚线边框颜色
        extendedProps: {
          eventType: 'ai-suggestion',
          aiSuggestion: newEventAiSuggestion.trim(),
        },
      };

      setEvents([...events, newEvent]);
      setIsAddModalOpen(false);
      setNewEventTitle('');
      setNewEventDate(dayjs());
      setNewEventStartTime(dayjs().hour(9).minute(0));
      setNewEventEndTime(dayjs().hour(10).minute(0));
      setNewEventAiSuggestion('');
      setNewEventType('normal');
      return;
    }

    // 普通事件 >= 1小时时也可以有AI建议
    const canHaveAiSuggestion = eventType === 'focus' || durationMinutes >= 60;

    const backgroundColor =
      eventType === 'focus' ? '#EDECE1' : (eventType === 'conflict' ? '#F1E7E1' : '#E6E6E6');
    const borderColor =
      eventType === 'focus' ? '#EDECE1' : (eventType === 'conflict' ? '#F5C1C1' : '#DDDDDD');

    const newEvent: CalendarEvent = {
      id: String(Date.now()),
      title: newEventTitle.trim(),
      start: startDateTime.format('YYYY-MM-DDTHH:mm:ss'),
      end: endDateTime.format('YYYY-MM-DDTHH:mm:ss'),
      backgroundColor,
      borderColor,
      extendedProps: {
        eventType,
        aiSuggestion: canHaveAiSuggestion && newEventAiSuggestion.trim() ? newEventAiSuggestion.trim() : undefined,
      },
    };

    // 添加到事件列表
    setEvents([...events, newEvent]);

    // 关闭弹窗并重置
    setIsAddModalOpen(false);
    setNewEventTitle('');
    setNewEventDate(dayjs());
    setNewEventStartTime(dayjs().hour(9).minute(0));
    setNewEventEndTime(dayjs().hour(10).minute(0));
    setNewEventAiSuggestion('');
  };

  // 取消新增日程
  const handleCancelAdd = () => {
    setIsAddModalOpen(false);
    setNewEventTitle('');
    setNewEventDate(dayjs());
    setNewEventStartTime(dayjs().hour(9).minute(0));
    setNewEventEndTime(dayjs().hour(10).minute(0));
    setNewEventAiSuggestion('');
    setNewEventType('normal');
  };

  // 点击事件 - 打开详情弹窗
  const handleEventClick = (clickInfo: EventClickArg) => {
    const event = events.find((e) => e.id === clickInfo.event.id);
    if (event) {
      setCurrentEvent(event);
      setIsDetailModalOpen(true);
    }
  };

  // 打开编辑弹窗
  const handleOpenEditModal = () => {
    if (!currentEvent) return;

    const startDate = dayjs(currentEvent.start);
    const endDate = currentEvent.end ? dayjs(currentEvent.end) : startDate.add(1, 'hour');
    const eventType = currentEvent.extendedProps?.eventType || 'normal';

    // 对于AI日程建议，title就是AI建议内容
    if (eventType === 'ai-suggestion') {
      setEditEventTitle(''); // AI日程建议不需要标题
      setEditEventAiSuggestion(currentEvent.extendedProps?.aiSuggestion || currentEvent.title || '');
    } else {
      setEditEventTitle(currentEvent.title);
      setEditEventAiSuggestion(currentEvent.extendedProps?.aiSuggestion || '');
    }

    setEditEventDate(startDate);
    setEditEventStartTime(startDate);
    setEditEventEndTime(endDate);
    setEditEventType(eventType);
    setIsDetailModalOpen(false);
    setIsEditModalOpen(true);
  };

  // 确认修改事件
  const handleUpdateEvent = () => {
    // 表单验证（AI日程建议类型不需要标题）
    if (!currentEvent || (editEventType !== 'ai-suggestion' && !editEventTitle.trim()) || !editEventDate || !editEventStartTime || !editEventEndTime) {
      if (editEventType !== 'ai-suggestion' && !editEventTitle.trim()) {
        showHojoMessage({ content: t('messages.enterEventTitle') });
      } else if (!editEventDate) {
        showHojoMessage({ content: t('messages.selectDate') });
      } else if (!editEventStartTime) {
        showHojoMessage({ content: t('messages.selectStartTime') });
      } else if (!editEventEndTime) {
        showHojoMessage({ content: t('messages.selectEndTime') });
      }
      return;
    }

    // 组合日期和时间
    const startDateTime = editEventDate
      .hour(editEventStartTime.hour())
      .minute(editEventStartTime.minute())
      .second(0);

    const endDateTime = editEventDate
      .hour(editEventEndTime.hour())
      .minute(editEventEndTime.minute())
      .second(0);

    // 如果结束时间早于开始时间，则结束时间设为第二天
    if (endDateTime.isBefore(startDateTime)) {
      endDateTime.add(1, 'day');
    }

    // 根据用户选择的事件类型设置
    const eventType = editEventType;
    // 计算事件持续时间（分钟）
    const durationMinutes = endDateTime.diff(startDateTime, 'minute');

    // AI日程建议类型：必须要有AI建议内容
    if (eventType === 'ai-suggestion') {
      if (!editEventAiSuggestion.trim()) {
        showHojoMessage({ content: t('messages.enterAiSuggestion') });
        return;
      }

      // 检查互斥逻辑：AI日程建议不能与其他事件在同一时间段共存（排除当前事件本身）
      const hasConflict = events.some((event) => {
        if (event.id === currentEvent.id) return false; // 排除当前事件
        const eventStart = dayjs(event.start);
        const eventEnd = event.end ? dayjs(event.end) : eventStart.add(1, 'hour');
        // 检查时间段是否有重叠
        return (
          (startDateTime.isBefore(eventEnd) && endDateTime.isAfter(eventStart)) ||
          (startDateTime.isSame(eventStart) && endDateTime.isSame(eventEnd))
        );
      });

      if (hasConflict) {
        showHojoMessage({ content: t('messages.aiSuggestionConflict') });
        return;
      }

      const updatedEvent: CalendarEvent = {
        ...currentEvent,
        title: editEventAiSuggestion.trim(), // AI日程建议使用AI建议内容作为title
        start: startDateTime.format('YYYY-MM-DDTHH:mm:ss'),
        end: endDateTime.format('YYYY-MM-DDTHH:mm:ss'),
        backgroundColor: 'transparent',
        borderColor: '#929191',
        extendedProps: {
          ...currentEvent.extendedProps,
          eventType: 'ai-suggestion',
          aiSuggestion: editEventAiSuggestion.trim(),
        },
      };

      setEvents(events.map((event) => (event.id === currentEvent.id ? updatedEvent : event)));
      setIsEditModalOpen(false);
      setCurrentEvent(null);
      setEditEventTitle('');
      setEditEventDate(null);
      setEditEventStartTime(null);
      setEditEventEndTime(null);
      setEditEventAiSuggestion('');
      setEditEventType('normal');
      return;
    }

    // 普通事件 >= 1小时时也可以有AI建议
    const canHaveAiSuggestion = eventType === 'focus' || durationMinutes >= 60;

    const backgroundColor =
      eventType === 'focus' ? '#EDECE1' : (eventType === 'conflict' ? '#F1E7E1' : '#E6E6E6');
    const borderColor =
      eventType === 'focus' ? '#EDECE1' : (eventType === 'conflict' ? '#F5C1C1' : '#DDDDDD');

    // 更新事件
    const updatedEvent: CalendarEvent = {
      ...currentEvent,
      title: editEventTitle.trim(),
      start: startDateTime.format('YYYY-MM-DDTHH:mm:ss'),
      end: endDateTime.format('YYYY-MM-DDTHH:mm:ss'),
      backgroundColor,
      borderColor,
      extendedProps: {
        ...currentEvent.extendedProps,
        eventType,
        aiSuggestion: canHaveAiSuggestion && editEventAiSuggestion.trim() ? editEventAiSuggestion.trim() : undefined,
      },
    };

    setEvents(events.map((event) => (event.id === currentEvent.id ? updatedEvent : event)));

    // 关闭弹窗并重置
    setIsEditModalOpen(false);
    setCurrentEvent(null);
    setEditEventTitle('');
    setEditEventDate(null);
    setEditEventStartTime(null);
    setEditEventEndTime(null);
    setEditEventAiSuggestion('');
  };

  // 取消修改
  const handleCancelEdit = () => {
    setIsEditModalOpen(false);
    setCurrentEvent(null);
    setEditEventTitle('');
    setEditEventDate(null);
    setEditEventStartTime(null);
    setEditEventEndTime(null);
    setEditEventAiSuggestion('');
    setEditEventType('normal');
  };

  // 删除事件
  const handleDeleteEvent = () => {
    if (!currentEvent) return;

    Modal.confirm({
      title: t('deleteConfirm.title'),
      content: t('deleteConfirm.content', { title: currentEvent.title }),
      okText: t('common.ok'),
      cancelText: t('common.cancel'),
      onOk: () => {
        // 从 events 状态中删除事件
        setEvents(events.filter((event) => event.id !== currentEvent.id));
        setIsDetailModalOpen(false);
        setCurrentEvent(null);
      },
    });
  };

  // 关闭详情弹窗
  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setCurrentEvent(null);
  };

  // 计算事件持续时间（分钟）
  const getEventDurationMinutes = (event: EventContentArg['event']): number => {
    if (!event.start || !event.end) return 0;
    const start = dayjs(event.start);
    const end = dayjs(event.end);
    return end.diff(start, 'minute');
  };

  const getEventDurationMinutesFromApiEvent = (event: any): number => {
    if (!event?.start || !event?.end) return 0;
    const start = dayjs(event.start);
    const end = dayjs(event.end);
    return end.diff(start, 'minute');
  };

  // 自定义事件内容
  const renderEventContent = (eventInfo: EventContentArg) => {
    const durationMinutes = getEventDurationMinutes(eventInfo.event);
    // 60分钟内规则不变：15分钟一个台阶，并用最小高度兜底（短事件更易读）。
    // 用于内容策略判断（短事件只显示标题），不是强行改 DOM 高度。
    const baseSlotHeight = 22; // 15min 对应高度（原 20px，改为 22px 以容纳 Focus 的分割线与 AI 建议）
    const eventHeight = durationMinutes <= 15 ? baseSlotHeight : (Math.ceil(durationMinutes / 15) * baseSlotHeight);

    const eventType = eventInfo.event.extendedProps?.eventType || 'normal';
    const aiSuggestion = eventInfo.event.extendedProps?.aiSuggestion || '';

    // AI日程建议：仅显示AI建议文本（1-2行，最高2行）
    if (eventType === 'ai-suggestion') {
      const isAiSuggestionTwoLines = durationMinutes > 120 && aiSuggestion;
      return (
        <div className={s.eventContentAiSuggestion}>
          <span
            className={isAiSuggestionTwoLines ? s.eventAiSuggestionTextTwoLines : s.eventAiSuggestionText}
            title={aiSuggestion}
          >
            {aiSuggestion}
          </span>
        </div>
      );
    }

    // 短事件（<=15min）只显示标题，不显示时间
    if (durationMinutes <= 15) {
      return (
        <div className={s.eventContentShort}>
          <span className={s.eventTitle} title={eventInfo.event.title}>
            {eventInfo.event.title}
          </span>
        </div>
      );
    }

    // Focus 卡片显示：标题、时间、AI建议（3层信息）
    if (eventType === 'focus') {
      // 格式化时间为 "精力峰值时段: 14:00-15:00" 格式
      let timeDisplay = '';
      if (eventInfo.event.start && eventInfo.event.end) {
        const startTime = dayjs(eventInfo.event.start).format('HH:mm');
        const endTime = dayjs(eventInfo.event.end).format('HH:mm');
        timeDisplay = t('labels.peakTimeRange', { start: startTime, end: endTime });
      } else {
        timeDisplay = eventInfo.timeText;
      }

      return (
        <div className={s.eventContentFocus}>
          <i className={s.eventTitle} title={eventInfo.event.title}>
            {eventInfo.event.title}
          </i>
          <b className={s.eventTimeFocus}>{timeDisplay}</b>
          {aiSuggestion && (
            <span
              className={durationMinutes > 120 ? s.eventAiSuggestionTwoLines : s.eventAiSuggestion}
              title={aiSuggestion}
            >
              {t('labels.aiSuggestionWithValue', { value: aiSuggestion })}
            </span>
          )}
        </div>
      );
    }

    // 普通 / 冲突事件显示标题和时间（标题在上，时间在下）
    // 如果时长 >= 1小时且有AI建议，也显示AI建议
    const showAiSuggestion = durationMinutes >= 60 && eventInfo.event.extendedProps?.aiSuggestion;

    return (
      <div className={s.eventContent}>
        <i className={s.eventTitle} title={eventInfo.event.title}>
          {eventInfo.event.title}
        </i>
        <b className={s.eventTime}>{eventInfo.timeText}</b>
        {showAiSuggestion && (
          <span
            className={durationMinutes > 120 ? s.eventAiSuggestionTwoLines : s.eventAiSuggestion}
            title={eventInfo.event.extendedProps?.aiSuggestion}
          >
            {t('labels.aiSuggestionWithValue', { value: eventInfo.event.extendedProps?.aiSuggestion })}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className={s.container}>
      <div className={s.content}>
        <div className={s.header}>
          <div className={s.headerTop}>
            <h1 className={`cnHeadlineMStrong ${s.title}`}>{t('pageTitle')}</h1>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleOpenAddModal}
              className={s.addButton}
            >
              {t('header.add')}
            </Button>
          </div>
          <p className={`cnBodyM ${s.description}`}>
            {t('header.description')}
          </p>
        </div>

        <div className={s.calendarWrapper}>
          <FullCalendar
            ref={calendarRef}
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
            left: 'prev,next today title',
            center: '',
            right: '',
          }}
            initialView="timeGridDay"
            editable
            selectable
            selectMirror
            dayMaxEvents={false}
            eventMaxStack={999}
            slotEventOverlap
            weekends
            select={handleDateSelect}
            eventClick={handleEventClick}
            events={events}
            eventContent={renderEventContent}
            buttonText={{ today: t('calendar.today') }}
            eventClassNames={(arg) => {
            const classes: string[] = [];
            const durationMinutes = getEventDurationMinutesFromApiEvent(arg.event);
            const isShort = durationMinutes > 0 && durationMinutes <= 15;
            if (isShort) {
              classes.push('fc-event-radius-8');
            }
            // 添加事件类型类名
            const eventType = arg.event.extendedProps?.eventType;
            if (eventType === 'focus') {
              classes.push('fc-event-focus');
            } else if (eventType === 'conflict') {
              classes.push('fc-event-conflict');
            } else if (eventType === 'ai-suggestion') {
              classes.push('fc-event-ai-suggestion');
            }
            return classes;
          }}
            locale={fullCalendarLocale}
            height="auto"
            slotLabelFormat={{
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          }}
            slotLabelInterval="01:00:00"
            allDaySlot={false}
            columnHeader={false}
            slotDuration="00:15:00"
            slotMinTime="00:00:00"
            slotMaxTime="24:00:00"
            eventMinHeight={22}
          />
        </div>
      </div>

      {/* 创建事件弹窗（点击日期范围） */}
      <Modal
        title={t('createModal.title')}
        open={isModalOpen}
        onOk={handleCreateEvent}
        onCancel={handleCancelCreate}
        okText={t('common.ok')}
        cancelText={t('common.cancel')}
      >
        <Input
          placeholder={t('placeholders.eventTitle')}
          value={eventTitle}
          onChange={(e) => setEventTitle(e.target.value)}
          onPressEnter={handleCreateEvent}
          autoFocus
        />
      </Modal>

      {/* 新增日程弹窗 */}
      <Modal
        title={t('addModal.title')}
        open={isAddModalOpen}
        onOk={handleAddEvent}
        onCancel={handleCancelAdd}
        okText={t('common.ok')}
        cancelText={t('common.cancel')}
        width={400}
        maskClosable={false}
        destroyOnClose
      >
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <div>
            <div className={s.formLabel}>{t('form.eventType')}</div>
            <Radio.Group
              value={newEventType}
              onChange={(e) => setNewEventType(e.target.value)}
              style={{ width: '100%' }}
            >
              <Radio value="normal">{t('eventTypes.normal')}</Radio>
              <Radio value="focus">{t('eventTypes.focus')}</Radio>
              <Radio value="conflict">{t('eventTypes.conflict')}</Radio>
              <Radio value="ai-suggestion">{t('eventTypes.aiSuggestion')}</Radio>
            </Radio.Group>
          </div>
          {/* 标题输入框（AI日程建议类型时不显示） */}
          {newEventType !== 'ai-suggestion' && (
            <div>
              <div className={s.formLabel}>{t('form.title')}</div>
              <Input
                placeholder={t('placeholders.eventTitle')}
                value={newEventTitle}
                onChange={(e) => setNewEventTitle(e.target.value)}
                onPressEnter={handleAddEvent}
                autoFocus
              />
            </div>
          )}
          <div>
            <div className={s.formLabel}>{t('form.date')}</div>
            <DatePicker
              value={newEventDate}
              onChange={(date) => setNewEventDate(date)}
              style={{ width: '100%' }}
              format="YYYY-MM-DD"
            />
          </div>
          <div>
            <div className={s.formLabel}>{t('form.startTime')}</div>
            <TimePicker
              value={newEventStartTime}
              onChange={(time) => setNewEventStartTime(time)}
              style={{ width: '100%' }}
              format="HH:mm"
            />
          </div>
          <div>
            <div className={s.formLabel}>{t('form.endTime')}</div>
            <TimePicker
              value={newEventEndTime}
              onChange={(time) => setNewEventEndTime(time)}
              style={{ width: '100%' }}
              format="HH:mm"
            />
          </div>
          {/* AI建议输入框（Focus 事件、AI日程建议或普通事件 >= 1小时时显示） */}
          {(() => {
            if (newEventType === 'focus' || newEventType === 'ai-suggestion') return true;
            if (!newEventDate || !newEventStartTime || !newEventEndTime) return false;
            const start = newEventDate.hour(newEventStartTime.hour()).minute(newEventStartTime.minute());
            const end = newEventDate.hour(newEventEndTime.hour()).minute(newEventEndTime.minute());
            const duration = end.diff(start, 'minute');
            return duration >= 60;
          })() && (
            <div>
              <div className={s.formLabel}>
                {newEventType === 'ai-suggestion' ? t('form.aiSuggestionRequired') : t('form.aiSuggestionOptional')}
              </div>
              <Input.TextArea
                placeholder={
                  newEventType === 'ai-suggestion'
                    ? t('placeholders.aiSuggestionRequired')
                    : t('placeholders.aiSuggestionOptional')
                }
                value={newEventAiSuggestion}
                onChange={(e) => setNewEventAiSuggestion(e.target.value)}
                rows={3}
                maxLength={200}
                showCount
              />
            </div>
          )}
        </Space>
      </Modal>

      {/* 事件详情弹窗 */}
      <Modal
        title={t('detailModal.title')}
        open={isDetailModalOpen}
        onCancel={handleCloseDetailModal}
        footer={[
          <Button key="delete" danger onClick={handleDeleteEvent}>
            {t('detailModal.delete')}
          </Button>,
          <Button key="edit" type="primary" onClick={handleOpenEditModal}>
            {t('detailModal.edit')}
          </Button>,
        ]}
        width={400}
        maskClosable
      >
        {currentEvent && (
          <Space direction="vertical" style={{ width: '100%' }} size="middle">
            {/* AI日程建议类型显示"AI建议"，其他类型显示"标题" */}
            {currentEvent.extendedProps?.eventType === 'ai-suggestion' ? (
              <div>
                <div className={s.formLabel}>{t('form.aiSuggestion')}</div>
                <div className={s.detailValue}>{currentEvent.extendedProps?.aiSuggestion || currentEvent.title}</div>
              </div>
            ) : (
              <div>
                <div className={s.formLabel}>{t('form.title')}</div>
                <div className={s.detailValue}>{currentEvent.title}</div>
              </div>
            )}
            <div>
              <div className={s.formLabel}>{t('form.startTime')}</div>
              <div className={s.detailValue}>
                {dayjs(currentEvent.start).format('YYYY-MM-DD HH:mm')}
              </div>
            </div>
            <div>
              <div className={s.formLabel}>{t('form.endTime')}</div>
              <div className={s.detailValue}>
                {currentEvent.end ? dayjs(currentEvent.end).format('YYYY-MM-DD HH:mm') : '-'}
              </div>
            </div>
            {/* AI建议显示在详情弹窗（Focus事件或普通/冲突事件 >= 1小时） */}
            {currentEvent.extendedProps?.eventType !== 'ai-suggestion' &&
              (currentEvent.extendedProps?.eventType === 'focus' || getEventDurationMinutesFromApiEvent(currentEvent) >= 60) &&
              currentEvent.extendedProps?.aiSuggestion && (
                <div>
                  <div className={s.formLabel}>{t('form.aiSuggestion')}</div>
                  <div className={s.detailValue}>{currentEvent.extendedProps.aiSuggestion}</div>
                </div>
              )}
          </Space>
        )}
      </Modal>

      {/* 编辑事件弹窗 */}
      <Modal
        title={t('editModal.title')}
        open={isEditModalOpen}
        onOk={handleUpdateEvent}
        onCancel={handleCancelEdit}
        okText={t('common.ok')}
        cancelText={t('common.cancel')}
        width={400}
        maskClosable={false}
        destroyOnClose
      >
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <div>
            <div className={s.formLabel}>{t('form.eventType')}</div>
            <Radio.Group
              value={editEventType}
              onChange={(e) => setEditEventType(e.target.value)}
              style={{ width: '100%' }}
            >
              <Radio value="normal">{t('eventTypes.normal')}</Radio>
              <Radio value="focus">{t('eventTypes.focus')}</Radio>
              <Radio value="conflict">{t('eventTypes.conflict')}</Radio>
              <Radio value="ai-suggestion">{t('eventTypes.aiSuggestion')}</Radio>
            </Radio.Group>
          </div>
          {/* 标题输入框（AI日程建议类型时不显示） */}
          {editEventType !== 'ai-suggestion' && (
            <div>
              <div className={s.formLabel}>{t('form.title')}</div>
              <Input
                placeholder={t('placeholders.eventTitle')}
                value={editEventTitle}
                onChange={(e) => setEditEventTitle(e.target.value)}
                onPressEnter={handleUpdateEvent}
                autoFocus
              />
            </div>
          )}
          <div>
            <div className={s.formLabel}>{t('form.date')}</div>
            <DatePicker
              value={editEventDate}
              onChange={(date) => setEditEventDate(date)}
              style={{ width: '100%' }}
              format="YYYY-MM-DD"
            />
          </div>
          <div>
            <div className={s.formLabel}>{t('form.startTime')}</div>
            <TimePicker
              value={editEventStartTime}
              onChange={(time) => setEditEventStartTime(time)}
              style={{ width: '100%' }}
              format="HH:mm"
            />
          </div>
          <div>
            <div className={s.formLabel}>{t('form.endTime')}</div>
            <TimePicker
              value={editEventEndTime}
              onChange={(time) => setEditEventEndTime(time)}
              style={{ width: '100%' }}
              format="HH:mm"
            />
          </div>
          {/* AI建议输入框（Focus 事件、AI日程建议或普通事件 >= 1小时时显示） */}
          {(() => {
            if (editEventType === 'focus' || editEventType === 'ai-suggestion') return true;
            if (!editEventDate || !editEventStartTime || !editEventEndTime) return false;
            const start = editEventDate.hour(editEventStartTime.hour()).minute(editEventStartTime.minute());
            const end = editEventDate.hour(editEventEndTime.hour()).minute(editEventEndTime.minute());
            const duration = end.diff(start, 'minute');
            return duration >= 60;
          })() && (
            <div>
              <div className={s.formLabel}>
                {editEventType === 'ai-suggestion' ? t('form.aiSuggestionRequired') : t('form.aiSuggestionOptional')}
              </div>
              <Input.TextArea
                placeholder={
                  editEventType === 'ai-suggestion'
                    ? t('placeholders.aiSuggestionRequired')
                    : t('placeholders.aiSuggestionOptional')
                }
                value={editEventAiSuggestion}
                onChange={(e) => setEditEventAiSuggestion(e.target.value)}
                rows={3}
                maxLength={200}
                showCount
              />
            </div>
          )}
        </Space>
      </Modal>
    </div>
  );
}

import React, { useEffect, useMemo, useRef, useState } from 'react';
import dayjs, { type Dayjs } from 'dayjs';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { PickerView } from 'antd-mobile';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import s from './index.module.less';

const BACK_TO_TODAY_ICON = '/assets/pa/icon/system/system-undo-send.svg';

export type THojoCalendarSelectionMode = 'day' | 'week';

export interface IHojoCalendarMonthProps {
  value?: Date;
  defaultValue?: Date;
  month?: Date;
  defaultMonth?: Date;
  selectionMode?: THojoCalendarSelectionMode;
  showHeader?: boolean;
  showOutsideDays?: boolean;
  enableYearMonthPicker?: boolean;
  enableBackToToday?: boolean;
  highlightSelectedWeek?: boolean;
  disabledDate?: (date: Date) => boolean;
  onSelect?: (date: Date) => void;
  onWeekSelect?: (weekStart: Date, weekEnd: Date) => void;
  onMonthChange?: (month: Date) => void;
  className?: string;
  ariaLabel?: string;
  weekStartsOn?: 0 | 1;
  yearRange?: [number, number];
  minMonth?: Date;
  maxMonth?: Date;
  pickerOpen?: boolean;
  onPickerOpenChange?: (open: boolean) => void;
}

function getStartOfWeek(date: Dayjs, weekStartsOn: 0 | 1): Dayjs {
  if (weekStartsOn === 1) {
    return date.subtract((date.day() + 6) % 7, 'day');
  }

  return date.subtract(date.day(), 'day');
}

function normalizeDate(date: Date | Dayjs): Dayjs {
  return dayjs(date).startOf('day');
}

function getWeekdaysMin(t: ReturnType<typeof useTranslation>['t'], weekStartsOn: 0 | 1) {
  const fullWeekdays = weekStartsOn === 1
    ? [
        t('common.weekday1', { defaultValue: '一' }),
        t('common.weekday2', { defaultValue: '二' }),
        t('common.weekday3', { defaultValue: '三' }),
        t('common.weekday4', { defaultValue: '四' }),
        t('common.weekday5', { defaultValue: '五' }),
        t('common.weekday6', { defaultValue: '六' }),
        t('common.weekday0', { defaultValue: '日' }),
      ]
    : [
        t('common.weekday0', { defaultValue: '日' }),
        t('common.weekday1', { defaultValue: '一' }),
        t('common.weekday2', { defaultValue: '二' }),
        t('common.weekday3', { defaultValue: '三' }),
        t('common.weekday4', { defaultValue: '四' }),
        t('common.weekday5', { defaultValue: '五' }),
        t('common.weekday6', { defaultValue: '六' }),
      ];

  return fullWeekdays.map((label) => label.replace(/^周/, ''));
}

export default function HojoCalendarMonth({
  value,
  defaultValue,
  month,
  defaultMonth,
  selectionMode = 'day',
  showHeader = true,
  showOutsideDays = true,
  enableYearMonthPicker = false,
  enableBackToToday = true,
  highlightSelectedWeek = false,
  disabledDate,
  onSelect,
  onWeekSelect,
  onMonthChange,
  className,
  ariaLabel,
  weekStartsOn = 0,
  yearRange,
  minMonth,
  maxMonth,
  pickerOpen,
  onPickerOpenChange,
}: IHojoCalendarMonthProps) {
  const { t } = useTranslation();
  const today = useMemo(() => dayjs().startOf('day'), []);
  const [internalValue, setInternalValue] = useState<Dayjs>(() => normalizeDate(defaultValue ?? value ?? new Date()));
  const selectedDate = value ? normalizeDate(value) : internalValue;
  const [internalMonth, setInternalMonth] = useState<Dayjs>(() => dayjs(defaultMonth ?? month ?? selectedDate.toDate()).startOf('month'));
  const displayMonth = month ? dayjs(month).startOf('month') : internalMonth;
  const minDisplayMonth = minMonth ? dayjs(minMonth).startOf('month') : undefined;
  const maxDisplayMonth = maxMonth ? dayjs(maxMonth).startOf('month') : undefined;
  const [internalPickerOpen, setInternalPickerOpen] = useState(false);
  const showYearMonthPicker = pickerOpen ?? internalPickerOpen;
  const weekdaysMin = useMemo(() => getWeekdaysMin(t, weekStartsOn), [t, weekStartsOn]);
  const monthFormat = t('common.dateFormatMonth', { defaultValue: 'MMM' });

  const weeks = useMemo(() => {
    const monthStart = displayMonth.startOf('month');
    const gridStart = getStartOfWeek(monthStart, weekStartsOn);
    const monthEnd = displayMonth.endOf('month');
    const rows: Dayjs[][] = [];
    let cursor = gridStart;

    while (cursor.isBefore(monthEnd) || cursor.isSame(monthEnd, 'day')) {
      rows.push(Array.from({ length: 7 }, (_, index) => cursor.add(index, 'day')));
      cursor = cursor.add(7, 'day');
    }

    return rows;
  }, [displayMonth, weekStartsOn]);

  const selectedWeekStart = getStartOfWeek(selectedDate, weekStartsOn);
  const selectedWeekIndex = weeks.findIndex((week) => getStartOfWeek(week[0], weekStartsOn).isSame(selectedWeekStart, 'day'));
  const displayYear = displayMonth.year();
  const displayMonthIndex = displayMonth.month();
  const yearMonthValue = useMemo(
    () => [displayYear.toString(), (displayMonthIndex + 1).toString()],
    [displayYear, displayMonthIndex],
  );

  // 月份切换方向：1 = 向后（右滑入），-1 = 向前（左滑入），0 = 无切换
  const prevMonthRef = useRef(displayMonth);
  let slideDirection = 0;
  if (displayMonth.isAfter(prevMonthRef.current, 'month')) slideDirection = 1;
  else if (displayMonth.isBefore(prevMonthRef.current, 'month')) slideDirection = -1;

  useEffect(() => {
    prevMonthRef.current = displayMonth;
  }, [displayMonth]);

  const yearOptions = useMemo(() => {
    const currentYear = dayjs().year();
    const [startYear, endYear] = yearRange ?? [
      minDisplayMonth?.year() ?? currentYear - 10,
      maxDisplayMonth?.year() ?? currentYear + 10,
    ];
    const minYear = Math.min(startYear, endYear);
    const maxYear = Math.max(startYear, endYear);

    return Array.from({ length: maxYear - minYear + 1 }, (_, index) => {
      const year = minYear + index;
      return { label: year.toString(), value: year.toString() };
    });
  }, [maxDisplayMonth, minDisplayMonth, yearRange]);

  const monthOptions = useMemo(
    () => Array.from({ length: 12 }, (_, index) => {
      const monthValue = index + 1;

      return {
        label: dayjs(new Date(2000, index, 1)).format(monthFormat),
        value: monthValue.toString(),
      };
    }),
    [monthFormat],
  );

  const clampMonth = (nextMonth: Dayjs) => {
    if (minDisplayMonth && nextMonth.isBefore(minDisplayMonth, 'month')) return minDisplayMonth;
    if (maxDisplayMonth && nextMonth.isAfter(maxDisplayMonth, 'month')) return maxDisplayMonth;
    return nextMonth;
  };

  const changeMonth = (offset: number) => {
    const nextMonth = clampMonth(displayMonth.add(offset, 'month').startOf('month'));
    setInternalMonth(nextMonth);
    onMonthChange?.(nextMonth.toDate());
  };

  const changeYearMonth = (value: (string | null)[]) => {
    const nextYear = Number(value[0] ?? displayMonth.year());
    const nextMonthIndex = Number(value[1] ?? displayMonth.month() + 1) - 1;
    const nextMonth = clampMonth(displayMonth.year(nextYear).month(nextMonthIndex).startOf('month'));
    setInternalMonth(nextMonth);
    onMonthChange?.(nextMonth.toDate());
  };

  const setPickerOpen = (open: boolean) => {
    setInternalPickerOpen(open);
    onPickerOpenChange?.(open);
  };

  const prevMonthDisabled = Boolean(minDisplayMonth && displayMonth.isSame(minDisplayMonth, 'month'));
  const nextMonthDisabled = Boolean(maxDisplayMonth && displayMonth.isSame(maxDisplayMonth, 'month'));
  const showBackToToday = enableBackToToday
    && (!selectedDate.isSame(today, 'day') || !displayMonth.isSame(today, 'month'));

  const goToToday = () => {
    const todayDate = today.toDate();
    const todayMonth = today.startOf('month');

    if (!selectedDate.isSame(today, 'day') && !disabledDate?.(todayDate)) {
      setInternalValue(today);
      onSelect?.(todayDate);

      if (selectionMode === 'week') {
        const weekStart = getStartOfWeek(today, weekStartsOn);
        onWeekSelect?.(weekStart.toDate(), weekStart.add(6, 'day').toDate());
      }
    }

    if (!displayMonth.isSame(today, 'month')) {
      const nextMonth = clampMonth(todayMonth);
      setInternalMonth(nextMonth);
      onMonthChange?.(nextMonth.toDate());
    }

    setPickerOpen(false);
  };

  const getDayAriaLabel = (date: Dayjs, isToday: boolean, isSelected: boolean, isDisabled: boolean) => {
    const labels = [date.format(t('common.dateFormatFull', { defaultValue: 'MMM D, YYYY' }))];
    if (isToday) labels.push(t('common.today', { defaultValue: 'Today' }));
    if (isSelected) labels.push(t('common.selected', { defaultValue: 'Selected' }));
    if (isDisabled) labels.push(t('common.disabled', { defaultValue: 'Disabled' }));
    return labels.join(', ');
  };

  const selectDate = (date: Dayjs) => {
    if (disabledDate?.(date.toDate())) return;

    const nextDate = date.startOf('day');
    setInternalValue(nextDate);

    if (!nextDate.isSame(displayMonth, 'month')) {
      setInternalMonth(nextDate.startOf('month'));
      onMonthChange?.(nextDate.startOf('month').toDate());
    }

    onSelect?.(nextDate.toDate());

    if (selectionMode === 'week') {
      const weekStart = getStartOfWeek(nextDate, weekStartsOn);
      onWeekSelect?.(weekStart.toDate(), weekStart.add(6, 'day').toDate());
    }
  };

  return (
    <section
      className={classNames(
        s.root,
        highlightSelectedWeek && s.highlightSelectedWeek,
        className,
      )}
      aria-label={ariaLabel ?? t('common.calendar', { defaultValue: 'Calendar' })}
    >
      {showHeader ? (
        <div className={s.header}>
          {enableYearMonthPicker ? (
            <button
              type="button"
              className={classNames('cnHeadlineXsStrong', s.title, s.titleInteractive)}
              onClick={() => setPickerOpen(!showYearMonthPicker)}
              aria-expanded={showYearMonthPicker}
              aria-label={t('common.selectMonth', { defaultValue: 'Select month' })}
            >
              <span>{displayMonth.format('YYYY MMM')}</span>
              <HojoRemoteSvgIcon
                url="/assets/pa/icon/system/system-chevron-right.svg"
                color="currentColor"
                className={classNames(s.titleIcon, showYearMonthPicker && s.titleIconOpen)}
              />
            </button>
          ) : (
            <span className={classNames('cnHeadlineXsStrong', s.title)}>{displayMonth.format('YYYY MMM')}</span>
          )}

          <span
            className={classNames(s.nav, showYearMonthPicker && s.navHidden)}
            aria-hidden={showYearMonthPicker}
          >
            {showBackToToday ? (
              <button
                type="button"
                className={classNames(s.navButton, s.navButtonToday)}
                disabled={showYearMonthPicker}
                tabIndex={showYearMonthPicker ? -1 : undefined}
                onClick={goToToday}
                aria-label={t('common.backToToday', { defaultValue: 'Back to today' })}
              >
                <HojoRemoteSvgIcon url={BACK_TO_TODAY_ICON} color="currentColor" className={s.navIcon} />
              </button>
            ) : null}
            <button
              type="button"
              className={s.navButton}
              disabled={showYearMonthPicker || prevMonthDisabled}
              tabIndex={showYearMonthPicker ? -1 : undefined}
              onClick={() => changeMonth(-1)}
              aria-label={t('common.prevMonth', { defaultValue: 'Previous month' })}
            >
              <HojoRemoteSvgIcon url="/assets/pa/icon/system/system-nav-back.svg" color="currentColor" className={s.navIcon} />
            </button>
            <button
              type="button"
              className={s.navButton}
              disabled={showYearMonthPicker || nextMonthDisabled}
              tabIndex={showYearMonthPicker ? -1 : undefined}
              onClick={() => changeMonth(1)}
              aria-label={t('common.nextMonth', { defaultValue: 'Next month' })}
            >
              <HojoRemoteSvgIcon url="/assets/pa/icon/system/system-chevron-right.svg" color="currentColor" className={s.navIcon} />
            </button>
          </span>
        </div>
      ) : null}

      {enableYearMonthPicker && showYearMonthPicker ? (
        <div className={s.yearMonthPicker}>
          <PickerView columns={[yearOptions, monthOptions]} value={yearMonthValue} onChange={changeYearMonth} />
        </div>
      ) : null}

      {!showYearMonthPicker ? (
        <div className={s.gridReveal}>
          <div className={s.weekdayRow}>
            {weekdaysMin.map((label, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <span key={`${label}-${index}`} className={classNames('cnBodyXs', s.weekday)}>
                {label}
              </span>
            ))}
          </div>

          <div
            key={displayMonth.format('YYYY-MM')}
            className={classNames(
              s.grid,
              slideDirection === 1 && s.gridSlideNext,
              slideDirection === -1 && s.gridSlidePrev,
            )}
          >
            {highlightSelectedWeek && selectedWeekIndex >= 0 ? (
              <span
                className={s.weekHighlightBar}
                style={{ '--hojo-week-index': selectedWeekIndex } as React.CSSProperties}
                aria-hidden
              />
            ) : null}
            {weeks.map((week) => (
              <div key={week[0].format('YYYY-MM-DD')} className={s.weekRow}>
                {week.map((day) => {
                    const isToday = day.isSame(today, 'day');
                    const isSelected = day.isSame(selectedDate, 'day');
                    const outsideMonth = !day.isSame(displayMonth, 'month');
                    const isDisabled = disabledDate?.(day.toDate()) ?? false;

                    if (outsideMonth && !showOutsideDays) {
                      return <span key={day.format('YYYY-MM-DD')} className={classNames(s.dayCell, s.dayCellHidden)} aria-hidden />;
                    }

                    return (
                      <button
                        key={day.format('YYYY-MM-DD')}
                        type="button"
                        className={classNames(
                          s.dayCell,
                          isToday && s.dayCellToday,
                          isSelected && s.dayCellSelected,
                          outsideMonth && s.dayCellOutside,
                          isDisabled && s.dayCellDisabled,
                        )}
                        disabled={isDisabled}
                        aria-label={getDayAriaLabel(day, isToday, isSelected, isDisabled)}
                        aria-pressed={isSelected}
                        onClick={() => selectDate(day)}
                      >
                        <span className={classNames(isSelected ? 'cnHeadlineXxsStrong' : 'cnBodyS', s.dayText)}>{day.date()}</span>
                      </button>
                    );
                  })}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export { HojoCalendarMonth };

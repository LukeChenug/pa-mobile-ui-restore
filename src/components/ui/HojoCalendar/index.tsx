import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import dayjs from 'dayjs';
import { DayPicker, type DayPickerProps } from 'react-day-picker';
import { PickerView } from 'antd-mobile';
import { zhCN } from 'date-fns/locale';
import s from './index.module.less';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import { getOssUriPrefix } from '@/config';

export type HojoCalendarProps = DayPickerProps & {
  /** 当前显示的月份（受控） */
  month?: Date;
  /** 月份变化回调 */
  onMonthChange?: (month: Date) => void;
};

export function HojoCalendar({
  className,
  showOutsideDays = false,
  month: controlledMonth,
  onMonthChange,
  ...props
}: HojoCalendarProps) {
  const { t } = useTranslation();
  // 内部月份状态
  const [internalMonth, setInternalMonth] = useState<Date>(
    controlledMonth ?? (props as HojoCalendarProps & { selected?: Date }).selected ?? new Date(),
  );
  // 是否显示年月滚轮选择器
  const [showYearMonthPicker, setShowYearMonthPicker] = useState(false);

  // 使用受控或非受控模式
  const currentMonth = controlledMonth || internalMonth;

  const handleMonthChange = (newMonth: Date) => {
    setInternalMonth(newMonth);
    onMonthChange?.(newMonth);
  };

  // 处理年月滚轮选择
  const handleYearMonthChange = (val: (string | null)[]) => {
    const year = parseInt(val[0] || currentMonth.getFullYear().toString(), 10);
    const month = parseInt(val[1] || (currentMonth.getMonth() + 1).toString(), 10) - 1;
    const newDate = new Date(year, month, 1);
    handleMonthChange(newDate);
  };

  // 年月选项（年份用纯数字，月份用 dayjs 本地化缩写，随全局 locale 自动切换）
  const yearOptions = useMemo(() => {
    const options: { label: string; value: string }[] = [];
    for (let year = 2020; year <= 2030; year++) {
      options.push({ label: year.toString(), value: year.toString() });
    }
    return options;
  }, []);
  const monthOptions = useMemo(() => {
    const options: { label: string; value: string }[] = [];
    for (let month = 1; month <= 12; month++) {
      options.push({
        label: dayjs(new Date(2000, month - 1, 1)).format('MMM'),
        value: month.toString(),
      });
    }
    return options;
  }, []);

  // 星期名称映射（复用 common.weekday0~6）
  const weekdayNames = useMemo(
    () => [
      t('common.weekday0'),
      t('common.weekday1'),
      t('common.weekday2'),
      t('common.weekday3'),
      t('common.weekday4'),
      t('common.weekday5'),
      t('common.weekday6'),
    ],
    [t],
  );

  // 自定义格式化
  const formatters = useMemo(
    () => ({
      formatYearDropdown: (date: Date) => `${date.getFullYear()}${t('common.year')}`,
      formatMonthDropdown: (date: Date) => `${date.getMonth() + 1}${t('common.month')}`,
      formatWeekdayName: (date: Date) => weekdayNames[date.getDay()],
    }),
    [t, weekdayNames],
  );

  // 当前年月值
  const currentYearMonthValue = [currentMonth.getFullYear().toString(), (currentMonth.getMonth() + 1).toString()];

  return (
    <div className={`${s.calendarContainer} ${className || ''}`}>
      {/* 自定义头部 */}
      <div className={s.customHeader}>
        <div className={s.yearMonthLabel} onClick={() => setShowYearMonthPicker(!showYearMonthPicker)}>
          <span>{dayjs(currentMonth).format(t('common.yearMonth'))}</span>
          <HojoRemoteSvgIcon
            className={`${s.dropdownIcon} ${showYearMonthPicker ? s.dropdownIconOpen : ''}`}
            url={`${getOssUriPrefix()}/assets/global-img/pa/calendar-right.svg`}
          />
        </div>
        <div className={s.navButtons}>
          <button
            className={s.navButton}
            onClick={() => {
              const prevMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
              handleMonthChange(prevMonth);
            }}
          >
            <HojoRemoteSvgIcon url={`${getOssUriPrefix()}/assets/global-img/pa/calendar-left.svg`} />
          </button>
          <button
            className={s.navButton}
            onClick={() => {
              const nextMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
              handleMonthChange(nextMonth);
            }}
          >
            <HojoRemoteSvgIcon url={`${getOssUriPrefix()}/assets/global-img/pa/calendar-right.svg`} />
          </button>
        </div>
      </div>

      {/* 年月滚轮选择器 */}
      {showYearMonthPicker && (
        <div className={s.yearMonthPicker}>
          <PickerView
            columns={[yearOptions, monthOptions]}
            value={currentYearMonthValue}
            onChange={handleYearMonthChange}
          />
        </div>
      )}

      {/* 日历网格 */}
      {!showYearMonthPicker && (
        <DayPicker
          showOutsideDays={showOutsideDays}
          className={s.calendar}
          locale={zhCN}
          formatters={formatters}
          month={currentMonth}
          onMonthChange={handleMonthChange}
          hideNavigation
          classNames={{
            // 容器
            months: s.months,
            month: s.month,
            month_caption: s.monthCaptionHidden,
            caption_label: s.captionLabel,
            // 导航（隐藏）
            nav: s.navHidden,
            // 星期头
            weekdays: s.weekdays,
            weekday: s.weekday,
            // 日期网格
            weeks: s.weeks,
            week: s.week,
            day: s.day,
            day_button: s.dayButton,
            // 状态
            selected: s.selected,
            today: s.today,
            outside: s.outside,
            disabled: s.disabled,
            hidden: s.hidden,
            range_start: s.rangeStart,
            range_end: s.rangeEnd,
            range_middle: s.rangeMiddle,
          }}
          {...props}
        />
      )}
    </div>
  );
}

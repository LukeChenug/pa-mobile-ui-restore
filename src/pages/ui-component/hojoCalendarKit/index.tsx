import React, { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import HojoCalendarMonth from '@/components/ui/HojoCalendarMonth';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'Hojo Calendar Kit',
  };
}

type TPropRow = {
  name: string;
  type: string;
  defaultValue: string;
  desc: string;
};

const PROP_ROWS: TPropRow[] = [
  { name: 'value', type: 'Date', defaultValue: '-', desc: '受控选中日期。传入即为受控模式。' },
  { name: 'defaultValue', type: 'Date', defaultValue: 'new Date()', desc: '非受控初始选中日期。' },
  { name: 'month', type: 'Date', defaultValue: '-', desc: '受控显示月份，配合 onMonthChange 使用。' },
  { name: 'defaultMonth', type: 'Date', defaultValue: 'value 所在月', desc: '非受控初始显示月份。' },
  { name: 'selectionMode', type: '\'day\' | \'week\'', defaultValue: '\'day\'', desc: '选择模式：单日或整周。' },
  { name: 'showHeader', type: 'boolean', defaultValue: 'true', desc: '是否显示顶部年月标题与导航。' },
  { name: 'showOutsideDays', type: 'boolean', defaultValue: 'true', desc: '是否显示相邻月份补位日期。' },
  { name: 'enableYearMonthPicker', type: 'boolean', defaultValue: 'false', desc: '是否启用点击标题展开年月选择器。' },
  { name: 'enableBackToToday', type: 'boolean', defaultValue: 'true', desc: '离开今天时，在月份切换按钮左侧显示「回到今天」。' },
  { name: 'highlightSelectedWeek', type: 'boolean', defaultValue: 'false', desc: '周选模式下是否高亮整周（带跟手滑动）。' },
  { name: 'disabledDate', type: '(date: Date) => boolean', defaultValue: '-', desc: '返回 true 的日期不可选。' },
  { name: 'weekStartsOn', type: '0 | 1', defaultValue: '0', desc: '周起始日：0 为周日，1 为周一。' },
  { name: 'minMonth', type: 'Date', defaultValue: '-', desc: '可导航的最早月份。' },
  { name: 'maxMonth', type: 'Date', defaultValue: '-', desc: '可导航的最晚月份。' },
  { name: 'yearRange', type: '[number, number]', defaultValue: '当前年 ±10', desc: '年月选择器的年份范围。' },
  { name: 'pickerOpen', type: 'boolean', defaultValue: '-', desc: '受控年月选择器展开状态。' },
  { name: 'onSelect', type: '(date: Date) => void', defaultValue: '-', desc: '选中日期回调。' },
  { name: 'onWeekSelect', type: '(start: Date, end: Date) => void', defaultValue: '-', desc: '周选模式下选中整周回调。' },
  { name: 'onMonthChange', type: '(month: Date) => void', defaultValue: '-', desc: '显示月份变化回调。' },
  { name: 'onPickerOpenChange', type: '(open: boolean) => void', defaultValue: '-', desc: '年月选择器展开状态变化回调。' },
  { name: 'ariaLabel', type: 'string', defaultValue: '\'Calendar\'', desc: '无障碍标签。' },
  { name: 'className', type: 'string', defaultValue: '-', desc: '自定义根节点类名。' },
];

// PLACEHOLDER_SECTIONS

export default function HojoCalendarKitDemo() {
  const today = useMemo(() => dayjs().startOf('day'), []);

  // Usage / 基础用法（非受控）
  // Day selection
  const [dayDate, setDayDate] = useState<Date>(today.toDate());
  const [dayMonth, setDayMonth] = useState<Date>(today.startOf('month').toDate());
  // Week selection
  const [weekDate, setWeekDate] = useState<Date>(today.toDate());
  // Unavailable dates
  const [unavailableDate, setUnavailableDate] = useState<Date>(today.add(2, 'day').toDate());
  // Year & month picker
  const [pickerDate, setPickerDate] = useState<Date>(today.toDate());
  const [pickerMonth, setPickerMonth] = useState<Date>(today.startOf('month').toDate());

  const disabledBeforeToday = (date: Date) => dayjs(date).isBefore(today, 'day');

  return (
    <UiComponentDocPage
      title="Calendar 日历"
      description="基于 dayjs 自研的月视图日历，支持单日 / 整周选择、禁用日期、年月切换与受控用法。"
    >
      {/* 1 · Usage */}
      <section className={s.section} aria-labelledby="sec-usage">
        <div className={s.sectionHeader}>
          <h2 id="sec-usage" className={sectionTitleClass(s.sectionTitle)}>基础用法</h2>
        </div>
        <article className={s.card}>
          <HojoCalendarMonth className={s.calendar} defaultValue={today.toDate()} showOutsideDays />
        </article>
      </section>

      {/* 2 · Day selection (controlled) */}
      <section className={s.section} aria-labelledby="sec-day">
        <div className={s.sectionHeader}>
          <h2 id="sec-day" className={sectionTitleClass(s.sectionTitle)}>日选择（受控）</h2>
        </div>
        <article className={s.card}>
          <HojoCalendarMonth
            className={s.calendar}
            value={dayDate}
            month={dayMonth}
            showOutsideDays
            onSelect={setDayDate}
            onMonthChange={setDayMonth}
          />
        </article>
      </section>

      {/* 3 · Week selection */}
      <section className={s.section} aria-labelledby="sec-week">
        <div className={s.sectionHeader}>
          <h2 id="sec-week" className={sectionTitleClass(s.sectionTitle)}>周选择</h2>
        </div>
        <article className={s.card}>
          <HojoCalendarMonth
            className={s.calendar}
            value={weekDate}
            selectionMode="week"
            showOutsideDays
            highlightSelectedWeek
            onSelect={setWeekDate}
          />
        </article>
      </section>

      {/* 4 · Unavailable dates */}
      <section className={s.section} aria-labelledby="sec-unavailable">
        <div className={s.sectionHeader}>
          <h2 id="sec-unavailable" className={sectionTitleClass(s.sectionTitle)}>禁用日期</h2>
        </div>
        <article className={s.card}>
          <HojoCalendarMonth
            className={s.calendar}
            value={unavailableDate}
            showOutsideDays={false}
            disabledDate={disabledBeforeToday}
            onSelect={setUnavailableDate}
          />
        </article>
      </section>

      {/* 5 · Year & month picker */}
      <section className={s.section} aria-labelledby="sec-picker">
        <div className={s.sectionHeader}>
          <h2 id="sec-picker" className={sectionTitleClass(s.sectionTitle)}>年月切换</h2>
        </div>
        <article className={s.card}>
          <HojoCalendarMonth
            className={s.calendar}
            value={pickerDate}
            month={pickerMonth}
            showOutsideDays
            enableYearMonthPicker
            onSelect={setPickerDate}
            onMonthChange={setPickerMonth}
          />
        </article>
      </section>

      {/* 6 · API reference */}
      <section className={s.section} aria-labelledby="sec-api">
        <div className={s.sectionHeader}>
          <h2 id="sec-api" className={sectionTitleClass(s.sectionTitle)}>API · Props</h2>
          <p className={`cnBodyS ${s.sectionDesc}`}>
            HojoCalendarMonth 支持受控与非受控两种用法：传入 value / month 即受控，否则使用
            defaultValue / defaultMonth 自管理状态。
          </p>
        </div>
        <article className={`${s.card} ${s.tableCard}`}>
          <table className={s.propTable}>
            <thead>
              <tr>
                <th className="cnBodySStrong">属性</th>
                <th className="cnBodySStrong">类型</th>
                <th className="cnBodySStrong">默认值</th>
                <th className="cnBodySStrong">说明</th>
              </tr>
            </thead>
            <tbody>
              {PROP_ROWS.map((row) => (
                <tr key={row.name}>
                  <td><code className={s.code}>{row.name}</code></td>
                  <td><code className={s.codeType}>{row.type}</code></td>
                  <td className="cnBodyS">{row.defaultValue}</td>
                  <td className="cnBodyS">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>
    </UiComponentDocPage>
  );
}


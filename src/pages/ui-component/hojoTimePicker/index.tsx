import React, { useState } from 'react';
import { HojoTimePicker } from '@/components/ui/HojoTimePicker';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'TimePicker',
  };
}

export default function TimePickerDemo() {
  const [time1, setTime1] = useState<string[]>(['09', '00']);

  return (
    <UiComponentDocPage title="TimePicker 时间选择器" description="选择小时与分钟，分钟以 5 分钟为间隔。">
      {/* 基础用法 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass(s.sectionTitle)}>基础用法</h2>
        <p className={`cnBodyS ${s.description}`}>
          选择时间，分钟以 5 分钟为间隔
        </p>
        <p className={`cnBodyS ${s.selectedTime}`}>
          选中时间: <span className={s.timeValue}>{time1[0]}:{time1[1]}</span>
        </p>
        <article className={s.previewCardCentered}>
          <div className={s.pickerWrapper}>
            <HojoTimePicker value={time1} onChange={setTime1} />
          </div>
        </article>
      </div>

      {/* 使用说明 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass(s.sectionTitle)}>组件说明</h2>
        <article className={s.previewCard}>
          <h3 className={`cnBodyS ${s.descTitle}`}>Props</h3>
          <ul className={`cnBodyS ${s.propsList}`}>
            <li>
              <code>value</code>: <span className={s.propType}>string[]</span> - 当前选中的时间值，格式为 [小时, 分钟]，例如 ['15', '00']
            </li>
            <li>
              <code>onChange</code>: <span className={s.propType}>(value: string[]) =&gt; void</span> - 时间变化回调
            </li>
            <li>
              <code>className</code>: <span className={s.propType}>string?</span> - 自定义类名（可选）
            </li>
          </ul>

          <h3 className={`cnBodyS ${s.descTitle}`}>特性</h3>
          <ul className={`cnBodyS ${s.featuresList}`}>
            <li>支持 24 小时制</li>
            <li>分钟以 5 分钟为间隔（00, 05, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55）</li>
            <li>滚轮式选择，交互友好</li>
            <li>自动补零显示（如 09:05）</li>
          </ul>

          <h3 className={`cnBodyS ${s.descTitle}`}>使用示例</h3>
          <pre className={s.codeBlock}>
            {`import { HojoTimePicker } from '@/components/ui/HojoTimePicker';

function MyComponent() {
  const [time, setTime] = useState(['09', '00']);
  
  return (
    <HojoTimePicker 
      value={time} 
      onChange={setTime} 
    />
  );
}`}
          </pre>
        </article>
      </div>
    </UiComponentDocPage>
  );
}


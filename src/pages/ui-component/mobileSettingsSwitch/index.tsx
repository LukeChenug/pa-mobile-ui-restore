import React, { useState } from 'react';
import HojoMobileSettingsSwitch from '@/components/ui/HojoMobileSettingsSwitch';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'Switch 组件 HojoMobileSettingsSwitch',
  };
}

const MobileSettingsSwitchDemo: React.FC = () => {
  const [interactiveOn, setInteractiveOn] = useState(true);
  const [interactiveOff, setInteractiveOff] = useState(false);

  return (
    <UiComponentDocPage
      title="HojoMobileSettingsSwitch"
      description="44×24 开关，外圆角 8、内块圆角 4。以下展示完整状态。"
    >
      <div className={s.wrap}>
      <div className={s.group}>
        <h3 className={sectionTitleClass(s.groupTitle)}>基础状态</h3>
        <div className={s.row}>
          <span className={`cnBodyM ${s.label}`}>开启（On）</span>
          <HojoMobileSettingsSwitch checked />
        </div>
        <div className={s.row}>
          <span className={`cnBodyM ${s.label}`}>关闭（Off）</span>
          <HojoMobileSettingsSwitch checked={false} />
        </div>
      </div>

      <div className={s.group}>
        <h3 className={sectionTitleClass(s.groupTitle)}>禁用状态</h3>
        <div className={s.row}>
          <span className={`cnBodyM ${s.label}`}>禁用-开启</span>
          <HojoMobileSettingsSwitch checked disabled />
        </div>
        <div className={s.row}>
          <span className={`cnBodyM ${s.label}`}>禁用-关闭</span>
          <HojoMobileSettingsSwitch checked={false} disabled />
        </div>
      </div>

      <div className={s.group}>
        <h3 className={sectionTitleClass(s.groupTitle)}>交互状态</h3>
        <div className={s.row}>
          <span className={`cnBodyM ${s.label}`}>可交互 A（当前 {interactiveOn ? 'On' : 'Off'}）</span>
          <HojoMobileSettingsSwitch checked={interactiveOn} onChange={setInteractiveOn} ariaLabel="interactive switch A" />
        </div>
        <div className={s.row}>
          <span className={`cnBodyM ${s.label}`}>可交互 B（当前 {interactiveOff ? 'On' : 'Off'}）</span>
          <HojoMobileSettingsSwitch
            checked={interactiveOff}
            onChange={setInteractiveOff}
            ariaLabel="interactive switch B"
          />
        </div>
      </div>
      </div>
    </UiComponentDocPage>
  );
};

export default MobileSettingsSwitchDemo;

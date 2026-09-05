import React, { useState, useMemo } from 'react';
import s from './index.module.less';
import HojoButtonDemo from './hojoButton';
import HojoPopupDemo from './hojoPopup';
import HojoToastDemo from './hojoToast';
import HojoHeaderDemo from './hojoHeader';
import HojoSpinDemo from './hojoSpin';
import HojoCalendarDemo from './hojoCalendar';
import HojoCalendarKitDemo from './hojoCalendarKit';
import HojoTimePickerDemo from './hojoTimePicker';
import HojoLoadingDotDemo from './hojoLoadingDot';
import HojoTabsDemo from './hojoTabs';
import HojoEmptyContentDemo from './hojoEmptyContent';
import HojoMobileDialogDemo from './hojoMobileDialog';
import HojoModalDemo from './hojoModal';
import HojoMessageDemo from './hojoMessage';
import MobileCardDemo from './mobileCard';
import IconLibraryDemo from './iconLibrary/index.tsx';
import MobileSettingsSwitchDemo from './mobileSettingsSwitch';
import MobileGroupedLinkListDemo from './mobileGroupedLinkList';
import MobileSectionDividerDemo from './mobileSectionDivider';

type TComponentItem = {
  key: string;
  label: string;
};

const COMPONENT_LIST: TComponentItem[] = [
  { key: 'hojoButton', label: 'HojoButton' },
  { key: 'hojoPopup', label: 'HojoPopup' },
  { key: 'hojoToast', label: 'HojoToast' },
  { key: 'hojoTimePicker', label: 'HojoTimePicker' },
  { key: 'hojoHeader', label: 'HojoHeader' },
  { key: 'hojoSpin', label: 'HojoSpin' },
  { key: 'hojoCalendar', label: 'HojoCalendar' },
  { key: 'hojoCalendarKit', label: 'Hojo Calendar Kit' },
  { key: 'hojoLoadingDot', label: 'HojoLoadingDot' },
  { key: 'hojoTabs', label: 'HojoTabs' },
  { key: 'hojoEmptyContent', label: 'HojoEmptyContent' },
  { key: 'hojoMobileDialog', label: 'HojoMobileDialog' },
  { key: 'hojoModal', label: '桌面端 HojoModal' },
  { key: 'hojoMessage', label: 'HojoMessage' },
  { key: 'mobileCard', label: 'MobileCard' },
  { key: 'iconLibrary', label: '图标库' },
  { key: 'mobileSettingsSwitch', label: 'Switch' },
  { key: 'mobileGroupedLinkList', label: '设置列表' },
  { key: 'mobileSectionDivider', label: '组间分割线' },
];

const COMPONENT_MAP: Record<string, React.ComponentType> = {
  hojoButton: HojoButtonDemo,
  hojoPopup: HojoPopupDemo,
  hojoToast: HojoToastDemo,
  hojoTimePicker: HojoTimePickerDemo,
  hojoHeader: HojoHeaderDemo,
  hojoSpin: HojoSpinDemo,
  hojoCalendar: HojoCalendarDemo,
  hojoCalendarKit: HojoCalendarKitDemo,
  hojoLoadingDot: HojoLoadingDotDemo,
  hojoTabs: HojoTabsDemo,
  hojoEmptyContent: HojoEmptyContentDemo,
  hojoMobileDialog: HojoMobileDialogDemo,
  hojoModal: HojoModalDemo,
  hojoMessage: HojoMessageDemo,
  mobileCard: MobileCardDemo,
  iconLibrary: IconLibraryDemo,
  mobileSettingsSwitch: MobileSettingsSwitchDemo,
  mobileGroupedLinkList: MobileGroupedLinkListDemo,
  mobileSectionDivider: MobileSectionDividerDemo,
};

export function pageConfig() {
  return {
    title: 'UI 组件库',
  };
}

export default function UiComponentPreview() {
  const [activeKey, setActiveKey] = useState<string>(COMPONENT_LIST[0]?.key ?? '');

  const PreviewComponent = useMemo(() => (activeKey ? COMPONENT_MAP[activeKey] : null), [activeKey]);

  return (
    <div className={s.page}>
      <aside className={s.sidebar}>
        <h2 className={`cnHeadlineMsStrong ${s.sidebarTitle}`}>组件列表</h2>
        <ul className={s.list}>
          {COMPONENT_LIST.map((item) => (
            <li
              key={item.key}
              className={`cnBodyM ${s.listItem} ${activeKey === item.key ? s.listItemActive : ''}`}
              onClick={() => setActiveKey(item.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveKey(item.key);
                }
              }}
              role="button"
              tabIndex={0}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </aside>
      <main className={s.preview}>
        <div className={s.previewInner}>
          {PreviewComponent ? <PreviewComponent /> : <p className="cnBodyM">请从左侧选择要预览的组件</p>}
        </div>
      </main>
    </div>
  );
}

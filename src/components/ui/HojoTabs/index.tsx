import React, { Suspense } from 'react';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';
import s from './index.module.less';

interface ITabItem {
  key: string;
  label: string;
  component?: React.LazyExoticComponent<React.ComponentType<any>>;
  props?: any;
  children?: React.ReactNode;
}

interface IHojoTabsProps {
  defaultActiveKey?: string;
  tabItems: ITabItem[];
  className?: string;
  style?: React.CSSProperties;
  isSticky?: boolean; // 是否启用sticky，默认false
  stickyTop?: number; // sticky的top值（单位px），仅在isSticky为true时生效
  onChange?: (activeKey: string) => void;
}

const HojoTabs: React.FC<IHojoTabsProps> = ({
  tabItems = [],
  defaultActiveKey,
  className,
  style,
  isSticky = false,
  stickyTop,
  onChange,
}) => {
  const handleTabChange = (activeKey: string) => {
    onChange && onChange(activeKey);
  };

  // 将 tabItems 转换为 AntD Tabs 的 items 格式
  const items: TabsProps['items'] = tabItems.map((item) => ({
    key: item.key,
    label: item.label,
    children: item.component ? (
      <Suspense fallback={<div />}>
        <item.component {...(item.props || {})} />
      </Suspense>
    ) : (
      item.children
    ),
  }));

  // 组合样式，包括sticky配置
  const combinedStyle = {
    ...style,
    ...(isSticky && stickyTop !== undefined ? { '--tabs-sticky-top': `${stickyTop}px` } : {}),
  } as React.CSSProperties;

  return (
    <div className={`${s.customTabsWrapper} ${className || ''} ${isSticky ? s.sticky : ''}`} style={combinedStyle}>
      <Tabs
        defaultActiveKey={defaultActiveKey || tabItems[0]?.key}
        items={items}
        onChange={handleTabChange}
        className={s.customTabs}
      />
    </div>
  );
};

export default HojoTabs;

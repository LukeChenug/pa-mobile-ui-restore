import React, { useState } from 'react';
import HojoTabs from '@/components/ui/HojoTabs';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'HojoTabs 示例',
  };
}

const CustomTabsDemo: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>('');

  return (
    <UiComponentDocPage
      title="HojoTabs"
      description="标签页组件：tabItems 配置 label、key，内容用 children 或 component。"
    >
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>基础用法</h2>
        <p className={`cnBodyM ${s.description}`}>
          tabItems 配置 label、key，内容用 children 或 component
        </p>

        <div className={s.demoCard}>
          <HojoTabs
            tabItems={[
              { key: 'tab1', label: '标签一', children: <div className={s.tabContent}>内容一</div> },
              { key: 'tab2', label: '标签二', children: <div className={s.tabContent}>内容二</div> },
              { key: 'tab3', label: '标签三', children: <div className={s.tabContent}>内容三</div> },
            ]}
            onChange={(key) => setActiveKey(key)}
          />
          {activeKey && (
            <p className={`cnBodyS ${s.hint}`}>当前选中: {activeKey}</p>
          )}
        </div>
      </div>

      <div className={s.section}>
        <h2 className={sectionTitleClass()}>吸顶 (isSticky)</h2>
        <p className={`cnBodyM ${s.description}`}>
          isSticky + stickyTop 可让 Tab 栏在滚动时吸顶
        </p>

        <div className={s.demoCard}>
          <div className={s.stickyDemo}>
            <HojoTabs
              isSticky
              stickyTop={0}
              tabItems={[
                { key: 'a', label: '选项 A', children: <div className={s.tabContent}>选项 A 内容</div> },
                { key: 'b', label: '选项 B', children: <div className={s.tabContent}>选项 B 内容</div> },
              ]}
            />
          </div>
        </div>
      </div>
    </UiComponentDocPage>
  );
};

export default CustomTabsDemo;

import React from 'react';
import HojoLoadingDot from '@/components/ui/HojoLoadingDot';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'HojoLoadingDot 示例',
  };
}

const LoadingDotDemo: React.FC = () => {
  return (
    <UiComponentDocPage title="HojoLoadingDot" description="加载动画点组件，支持不同尺寸与颜色。">
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>基础用法</h2>
        <p className={`cnBodyM ${s.description}`}>
          type：light / dark；可配置 dotSize、gap
        </p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">默认深色 (type=dark)</span>
            <HojoLoadingDot />
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">浅色 (type=light)，用于深色背景</span>
            <div className={s.darkBg}>
              <HojoLoadingDot type="light" />
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">自定义尺寸 dotSize=8, gap=6</span>
            <HojoLoadingDot type="dark" dotSize={8} gap={6} />
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">大号浅色 dotSize=10, gap=8</span>
            <div className={s.darkBg}>
              <HojoLoadingDot type="light" dotSize={10} gap={8} />
            </div>
          </div>
        </div>
      </div>
    </UiComponentDocPage>
  );
};

export default LoadingDotDemo;

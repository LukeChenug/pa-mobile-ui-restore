import React from 'react';
import HojoMobileSectionDivider from '@/components/ui/HojoMobileSectionDivider';
import { UiComponentDocPage } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: '组间分割线 HojoMobileSectionDivider',
  };
}

const MobileSectionDividerDemo: React.FC = () => (
  <UiComponentDocPage
    title="HojoMobileSectionDivider"
    description="组间分割线：居中细线，默认宽 362px，上下留白；可通过 lineWidthPx 调整。"
  >
    <div className={s.wrap}>
    <div className={s.demoBlock}>
      <p className={`cnBodyS ${s.demoLabel}`}>默认（362px）</p>
      <HojoMobileSectionDivider />
    </div>

    <div className={s.demoBlock}>
      <p className={`cnBodyS ${s.demoLabel}`}>lineWidthPx=280</p>
      <HojoMobileSectionDivider lineWidthPx={280} />
    </div>
    </div>
  </UiComponentDocPage>
);

export default MobileSectionDividerDemo;

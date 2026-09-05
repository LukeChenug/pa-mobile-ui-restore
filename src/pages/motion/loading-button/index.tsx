import React from 'react';

import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

/**
 * Loading Button Component
 * 基于 Figma 设计还原的加载按钮
 * - 60x60px 圆形按钮
 * - 深色背景 (--text-primary)
 * - 三个白色点动画
 */

// 加载按钮组件
const LoadingButton: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 60, className = '' }) => {
  const dotSize = size * 0.1;
  const gap = size * 0.067;

  return (
    <div
      className={`${s.loadingButton} ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: 'var(--text-primary)',
      }}
    >
      {/* 三个加载点 */}
      <div className={s.dotsContainer} style={{ gap }}>
        {[0, 1, 2].map((index) => (
          <span
            key={index}
            className={s.dot}
            style={{
              width: dotSize,
              height: dotSize,
              animationDelay: `${index * 0.15}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'loading-button' }),
  };
}

// 展示页面
export default function LoadingButtonPage() {
  return (
    <div className={s.container}>
      <LoadingButton size={60} />
    </div>
  );
}

// 导出组件供其他页面使用
export { LoadingButton };

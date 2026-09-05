import React from 'react';
import s from './index.module.less';

interface IHojoLoadingDotProps {
  className?: string;
  dotClassName?: string;
  type?: 'light' | 'dark';
  dotSize?: number; // 点的尺寸，默认 5px
  gap?: number; // 点之间的间距，默认 4px
}

/**
 * HojoLoadingDot Component
 * 三个点的加载动画
 * - 支持 light/dark 两种颜色
 * - 可自定义点尺寸和间距
 * - 跳动 + 透明度变化动画
 */
const HojoLoadingDot: React.FC<IHojoLoadingDotProps> = ({
  className = '',
  dotClassName = '',
  type = 'dark',
  dotSize = 5,
  gap = 4,
}) => {
  const colorClass = type === 'light' ? s.lightColor : s.darkColor;

  return (
    <span className={`${s.dotsContainer} ${className}`}>
      {[0, 1, 2].map((index) => (
        <span
          key={index}
          className={`${s.dot} ${colorClass} ${dotClassName}`}
          style={{
            width: dotSize,
            height: dotSize,
            marginRight: index < 2 ? gap : 0,
            animationDelay: `${index * 0.2}s`,
          }}
        />
      ))}
    </span>
  );
};

export default HojoLoadingDot;

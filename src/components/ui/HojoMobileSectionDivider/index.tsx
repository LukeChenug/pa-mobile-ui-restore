import React from 'react';
import s from './index.module.less';

export type THojoMobileSectionDividerVariant = 'section' | 'listInset' | 'listCard';

export interface IHojoMobileSectionDividerProps {
  className?: string;
  /** 线条长度，默认 362（单位 px，对应 Figma 3040:6281）；仅 variant=section 生效 */
  lineWidthPx?: number;
  /**
   * section：组间分割（默认，居中细线 + 上下留白）；
   * listInset：设置/个人中心列表行分隔（与 HojoMobileSettingsList dividerVariant=default 一致）；
   * listCard：卡片内列表全宽底线（与 HojoMobileSettingsList dividerVariant=card 一致）
   */
  variant?: THojoMobileSectionDividerVariant;
}

const HojoMobileSectionDivider: React.FC<IHojoMobileSectionDividerProps> = ({
  className,
  lineWidthPx = 362,
  variant = 'section',
}) => {
  if (variant === 'listInset') {
    return (
      <div className={`${s.wrapInset} ${className ?? ''}`} aria-hidden>
        <div className={s.lineInset} />
      </div>
    );
  }
  if (variant === 'listCard') {
    return <div className={`${s.wrapListCard} ${className ?? ''}`} aria-hidden />;
  }
  return (
    <div className={`${s.wrap} ${className ?? ''}`} aria-hidden>
      <div className={s.line} style={{ width: lineWidthPx }} />
    </div>
  );
};

export default HojoMobileSectionDivider;

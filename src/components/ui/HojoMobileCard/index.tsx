import React from 'react';
import s from './index.module.less';

export type HojoMobileCardRootTag = 'div' | 'section' | 'article';

export interface HojoMobileCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'className' | 'style'> {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  /**
   * content：与 402 内容区常见卡片同宽（max-width 362）；
   * full：占满父级，用于按钮内等已限制宽度的容器。
   */
  maxWidth?: 'content' | 'full';
  /** 根节点标签，默认 div */
  as?: HojoMobileCardRootTag;
}

const HojoMobileCard: React.FC<HojoMobileCardProps> = ({
  children,
  className,
  style,
  maxWidth = 'content',
  as: Root = 'div',
  ...rest
}) => {
  const rootClass = [s.root, maxWidth === 'full' && s.fullWidth, className].filter(Boolean).join(' ');
  return (
    <Root className={rootClass} style={style} {...rest}>
      {children}
    </Root>
  );
};

export default HojoMobileCard;

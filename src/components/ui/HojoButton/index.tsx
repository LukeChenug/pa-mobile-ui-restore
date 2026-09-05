import React from 'react';
import s from './index.module.less';
import { Button } from 'antd';

export interface IHojoButtonProps {
  /** 按钮文字 */
  children: React.ReactNode;
  /** 点击事件 */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** 是否禁用 */
  disabled?: boolean;
  /** 自适应宽度为父级 100%（Ant Design `block`） */
  block?: boolean;
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** 自定义类名 */
  className?: string;
  /** 按钮样式变体：'default' 黑色，'white' 描边，'muted' 次级灰底（如导出），'disabled' 禁用态 */
  variant?: 'default' | 'white' | 'muted' | 'disabled';
  /** 按钮尺寸：'small' 28px，'large' 44px，'xlarge' 52px（--size-comph-m），默认 large */
  size?: 'small' | 'large' | 'xlarge';
}

type TButtonVariant = NonNullable<IHojoButtonProps['variant']>;

const VARIANT_CLASS: Record<Exclude<TButtonVariant, 'default'>, string> = {
  white: s.white,
  muted: s.muted,
  disabled: s.disabled,
};

const HojoButton: React.FC<IHojoButtonProps> = ({
  children,
  onClick,
  style,
  disabled = false,
  block = false,
  className,
  variant = 'default',
  size = 'large',
}) => {
  const resolvedVariant = disabled && variant === 'default' ? 'disabled' : variant;
  const isDisabled = disabled || resolvedVariant === 'disabled';
  const variantExtra = resolvedVariant === 'default' ? '' : VARIANT_CLASS[resolvedVariant];
  const sizeClassName =
    size === 'small' ? s.small : size === 'xlarge' ? s.xlarge : size === 'large' ? s.large : '';
  const buttonClassName =
    `${s.customButton} ${variantExtra} ${sizeClassName} cnHeadlineMs ${className || ''}`.trim();

  return (
    <Button
      autoInsertSpace={false}
      type="default"
      className={buttonClassName}
      block={block}
      onClick={onClick}
      disabled={isDisabled}
      style={style}
    >
      {children}
    </Button>
  );
};

export default HojoButton;

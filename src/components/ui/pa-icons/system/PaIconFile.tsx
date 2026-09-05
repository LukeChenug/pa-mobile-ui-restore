import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconFile: React.FC<IPaSystemIconProps> = ({
  size = PA_SYSTEM_ICON_DEFAULT_SIZE,
  className,
  style,
  ...rest
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    width={size}
    height={size}
    className={classNames(rootStyles.svg, className)}
    style={style}
    aria-hidden
    focusable={false}
    {...rest}
  >
    <path d="M20.64 9.12002V20.6328C20.64 21.1691 20.2129 21.6 19.6863 21.6H4.31362C3.7871 21.6 3.35995 21.1738 3.35995 20.6479V3.35215C3.35995 2.83712 3.78901 2.40002 4.31828 2.40002H13.92V8.16002C13.92 8.69021 14.3497 9.12002 14.88 9.12002H20.64ZM20.64 7.20002H15.84V2.40308L20.64 7.20002ZM8.15995 7.20002V9.12002H11.04V7.20002H8.15995ZM8.15995 11.04V12.96H15.84V11.04H8.15995ZM8.15995 14.88V16.8H15.84V14.88H8.15995Z" fill="currentColor" />
  </svg>
);

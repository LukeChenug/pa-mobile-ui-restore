import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconMore: React.FC<IPaSystemIconProps> = ({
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
    <path d="M13.5001 10.5H10.5001V13.5H13.5001V10.5Z" fill="currentColor" />
    <path d="M18.8492 10.5H15.8492V13.5H18.8492V10.5Z" fill="currentColor" />
    <path d="M8.15076 10.5H5.15076V13.5H8.15076V10.5Z" fill="currentColor" />
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconInstant: React.FC<IPaSystemIconProps> = ({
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
    <path d="M9.2758 13.7478H5.2508C4.7253 13.7478 4.3628 13.2218 4.5498 12.731L8.5493 2.233C8.6034 2.09097 8.69939 1.96873 8.82453 1.88248C8.94967 1.79622 9.09806 1.75002 9.25005 1.75H15.999C16.5315 1.75 16.8945 2.2895 16.6935 2.78275L14.3648 8.49875H18.7488C19.3935 8.49875 19.7375 9.25875 19.3123 9.74325L8.5638 21.9907C8.0413 22.5862 7.07255 22.0702 7.2753 21.3045L9.2758 13.7478Z" fill="currentColor" />
  </svg>
);

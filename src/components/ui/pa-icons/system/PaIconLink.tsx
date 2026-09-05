import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconLink: React.FC<IPaSystemIconProps> = ({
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
    <path d="M18.364 15.5356L16.9498 14.1214L18.364 12.7072C20.3166 10.7546 20.3166 7.58872 18.364 5.6361C16.4114 3.68347 13.2455 3.68347 11.2929 5.6361L9.87867 7.05031L8.46446 5.6361L9.87867 4.22188C12.6124 1.48821 17.0445 1.48821 19.7782 4.22188C22.5119 6.95555 22.5119 11.3877 19.7782 14.1214L18.364 15.5356ZM15.5355 18.3641L14.1213 19.7783C11.3877 22.5119 6.95549 22.5119 4.22182 19.7783C1.48815 17.0446 1.48815 12.6124 4.22182 9.87874L5.63603 8.46452L7.05025 9.87874L5.63603 11.293C3.68341 13.2456 3.68341 16.4114 5.63603 18.3641C7.58865 20.3167 10.7545 20.3167 12.7071 18.3641L14.1213 16.9498L15.5355 18.3641ZM14.8284 7.75742L16.2427 9.17163L9.17157 16.2427L7.75735 14.8285L14.8284 7.75742Z" fill="currentColor" />
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconSend: React.FC<IPaSystemIconProps> = ({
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
    <path d="M2.77251 9.10382C2.27609 8.93813 2.27216 8.67081 2.78272 8.5004L20.915 2.4486C21.4171 2.28103 21.705 2.56242 21.5643 3.05542L16.3837 21.2109C16.2402 21.7135 15.9509 21.731 15.7387 21.2531L12.3239 13.5599L18.024 5.95012L10.4238 11.6575L2.77251 9.10382Z" fill="currentColor" />
  </svg>
);

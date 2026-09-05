import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconCameraFilled: React.FC<IPaSystemIconProps> = ({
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
    <path d="M2.4 4.31368C2.4 3.78699 2.8371 3.36002 3.35213 3.36002H20.6479C21.1738 3.36002 21.6 3.78717 21.6 4.31368V19.6864C21.6 20.213 21.1629 20.64 20.6479 20.64H3.35213C2.82629 20.64 2.4 20.2129 2.4 19.6864V4.31368ZM12 14.88C10.4094 14.88 9.12 13.5906 9.12 12C9.12 10.4094 10.4094 9.12002 12 9.12002C13.5906 9.12002 14.88 10.4094 14.88 12C14.88 13.5906 13.5906 14.88 12 14.88ZM12 16.8C14.6509 16.8 16.8 14.651 16.8 12C16.8 9.34905 14.6509 7.20002 12 7.20002C9.34904 7.20002 7.2 9.34905 7.2 12C7.2 14.651 9.34904 16.8 12 16.8ZM17.76 5.28002V7.20002H19.68V5.28002H17.76Z" fill="currentColor" />
  </svg>
);

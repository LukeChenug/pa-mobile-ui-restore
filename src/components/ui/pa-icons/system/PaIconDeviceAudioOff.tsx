import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconDeviceAudioOff: React.FC<IPaSystemIconProps> = ({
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
    <path d="M5.99998 2.4V21.6H18V12H20.4V22.8C20.4 23.4628 19.8627 24 19.2 24H4.79998C4.13724 24 3.59998 23.4628 3.59998 22.8V1.2C3.59998 0.537264 4.13724 0 4.79998 0H13.2V2.4H5.99998ZM13.2 19.2C13.2 19.8628 12.6627 20.4 12 20.4C11.3372 20.4 10.8 19.8628 10.8 19.2C10.8 18.5372 11.3372 18 12 18C12.6627 18 13.2 18.5372 13.2 19.2Z" fill="currentColor" />
    <path d="M20.661 3.60608L21.1708 4.11682L21.2948 4.24084L21.1708 4.36389L19.2518 6.28186L21.2948 8.32483L20.537 9.08264L18.494 7.03967L16.576 8.95862L16.453 9.08264L16.329 8.95862L15.8182 8.44885L15.6952 8.32483L15.8182 8.20081L17.7362 6.28186L15.6952 4.24084L15.8182 4.11682L16.329 3.60608L16.453 3.48303L18.494 5.52405L20.413 3.60608L20.537 3.48303L20.661 3.60608Z" fill="currentColor" stroke="currentColor" strokeWidth="0.35" />
  </svg>
);

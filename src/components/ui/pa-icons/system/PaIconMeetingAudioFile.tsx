import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconMeetingAudioFile: React.FC<IPaSystemIconProps> = ({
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
    <path d="M16 2L21 7V21.0078C21 21.5555 20.5552 21.9999 20.0068 22H3.99316C3.44463 21.9999 3 21.5442 3 21.0078V2.99219C3 2.44452 3.44482 2.00013 3.99316 2H16ZM7.12109 11.7871C7.37261 14.0624 9.17886 15.8693 11.4541 16.1211V18.333H12.5459V16.1211C14.8211 15.8693 16.6274 14.0624 16.8789 11.7871H15.7793C15.5146 13.6375 13.9235 15.0605 12 15.0605C10.0764 15.0605 8.48537 13.6375 8.2207 11.7871H7.12109ZM12 6.33301C10.4937 6.33301 9.27246 7.55432 9.27246 9.06055V11.2422C9.27251 12.7484 10.4938 13.9697 12 13.9697C13.5062 13.9697 14.7275 12.7484 14.7275 11.2422V9.06055C14.7275 7.55432 13.5062 6.33301 12 6.33301Z" fill="currentColor" />
  </svg>
);

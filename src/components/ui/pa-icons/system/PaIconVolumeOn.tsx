import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconVolumeOn: React.FC<IPaSystemIconProps> = ({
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
    <path d="M7.28976 10.2547L10.2546 7.82889V16.1713L7.28976 13.7456H4.14548V10.2547H7.28976ZM3.27275 15.491H6.66669L11.2874 19.2715C11.3653 19.3353 11.4629 19.3701 11.5637 19.3701C11.8046 19.3701 12 19.1748 12 18.9338V5.06638C12 4.96565 11.9652 4.86802 11.9014 4.79006C11.7488 4.60354 11.4739 4.57605 11.2874 4.72865L6.66669 8.50918H3.27275C2.79076 8.50918 2.40002 8.89991 2.40002 9.38191V14.6183C2.40002 15.1003 2.79076 15.491 3.27275 15.491ZM21.6 12C21.6 14.8731 20.338 17.4513 18.3379 19.2107L17.1007 17.9733C18.7862 16.5327 19.8546 14.3911 19.8546 12C19.8546 9.6089 18.7862 7.46734 17.1007 6.02671L18.3379 4.78938C20.338 6.5487 21.6 9.12697 21.6 12ZM17.2364 12C17.2364 10.3316 16.4562 8.84554 15.2407 7.88663L13.9935 9.13386C14.8986 9.76459 15.4909 10.8131 15.4909 12C15.4909 13.1869 14.8986 14.2354 13.9935 14.8662L15.2407 16.1134C16.4562 15.1545 17.2364 13.6683 17.2364 12Z" fill="currentColor" />
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconMicrophone: React.FC<IPaSystemIconProps> = ({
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
    <path d="M12 2.80591C14.3081 2.80591 16.1792 4.67698 16.1792 6.98506V10.3284C16.1792 12.6364 14.3081 14.5075 12 14.5075C9.69192 14.5075 7.82085 12.6364 7.82085 10.3284V6.98506C7.82085 4.67698 9.69192 2.80591 12 2.80591ZM4.52344 11.1642H6.20844C6.61401 13.9996 9.05247 16.1792 12 16.1792C14.9475 16.1792 17.386 13.9996 17.7916 11.1642H19.4765C19.0911 14.651 16.3226 17.4195 12.8359 17.805V21.1942H11.1642V17.805C7.6774 17.4195 4.90888 14.651 4.52344 11.1642Z" fill="currentColor" />
  </svg>
);

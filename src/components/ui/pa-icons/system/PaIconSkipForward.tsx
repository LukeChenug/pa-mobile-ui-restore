import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconSkipForward: React.FC<IPaSystemIconProps> = ({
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
    <path d="M16.376 12.4161L5.77735 19.4818C5.54759 19.635 5.23715 19.5729 5.08397 19.3432C5.02922 19.261 5 19.1645 5 19.0658V4.93433C5 4.65818 5.22386 4.43433 5.5 4.43433C5.59871 4.43433 5.69522 4.46355 5.77735 4.5183L16.376 11.584C16.6057 11.7372 16.6678 12.0477 16.5146 12.2774C16.478 12.3323 16.4309 12.3795 16.376 12.4161Z" fill="currentColor" />
    <rect x="17" y="4" width="2" height="16" fill="currentColor" />
  </svg>
);

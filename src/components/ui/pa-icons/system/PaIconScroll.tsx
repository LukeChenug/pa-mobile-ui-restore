import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconScroll: React.FC<IPaSystemIconProps> = ({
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
    <path d="M6.31909 12.5303L12 17.1276L17.6809 12.5303" stroke="currentColor" strokeWidth="1.3" />
    <circle cx="11.9998" cy="10.5468" r="0.866667" fill="currentColor" />
    <circle cx="11.9998" cy="6.65549" r="0.866667" fill="currentColor" />
  </svg>
);

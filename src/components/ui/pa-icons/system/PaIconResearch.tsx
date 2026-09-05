import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconResearch: React.FC<IPaSystemIconProps> = ({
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
    <path d="M20.1 19.2H12.9V5.7C12.9 4.20884 14.1088 3 15.6 3H20.1C20.5971 3 21 3.40295 21 3.9V18.3C21 18.7971 20.5971 19.2 20.1 19.2ZM11.1 19.2H3.9C3.40295 19.2 3 18.7971 3 18.3V3.9C3 3.40295 3.40295 3 3.9 3H8.4C9.89116 3 11.1 4.20884 11.1 5.7V19.2ZM11.1 19.2H12.9V21H11.1V19.2Z" fill="currentColor" />
  </svg>
);

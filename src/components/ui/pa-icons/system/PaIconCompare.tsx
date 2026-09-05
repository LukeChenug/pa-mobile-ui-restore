import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconCompare: React.FC<IPaSystemIconProps> = ({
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
    <path d="M16.0206 4H19C19.5523 4 20 4.44772 20 5V8M16.0206 20H19C19.5523 20 20 19.5523 20 19V16" stroke="currentColor" strokeWidth="2" />
    <path d="M14.3116 4H5C4.44772 4 4 4.44772 4 5V19C4 19.5523 4.44772 20 5 20H14.3116" stroke="currentColor" strokeWidth="2" />
    <path d="M12 2V22" stroke="currentColor" strokeWidth="2" />
    <path d="M20 9.90332V14.0967" stroke="currentColor" strokeWidth="2" />
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconLoadingDots: React.FC<IPaSystemIconProps> = ({
  size = PA_SYSTEM_ICON_DEFAULT_SIZE,
  className,
  style,
  ...rest
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 16"
    fill="none"
    width={size}
    height={size}
    className={classNames(rootStyles.svg, className)}
    style={style}
    aria-hidden
    focusable={false}
    {...rest}
  >
    <rect x="0.799957" y="6.3999" width="3.33333" height="3.33333" fill="currentColor" />
    <rect x="6.53326" y="6.3999" width="3.33333" height="3.33333" fill="currentColor" />
    <rect x="12.2665" y="6.3999" width="3.33333" height="3.33333" fill="currentColor" fillOpacity="0.5" />
  </svg>
);

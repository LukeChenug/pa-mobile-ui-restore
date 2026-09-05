import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconLanguageDirectionArrow: React.FC<IPaSystemIconProps> = ({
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
    <path fillRule="evenodd" clipRule="evenodd" d="M19.9199 11.9998L18.8066 13.113H3.00098V10.8865H18.8066L19.9199 11.9998Z" fill="currentColor" />
    <path d="M15.248 7.00012L20.3337 12.0858L15.248 17.1716" stroke="currentColor" strokeWidth="2" />
  </svg>
);

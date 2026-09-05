import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconPhoto: React.FC<IPaSystemIconProps> = ({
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
    <path d="M21.0001 7L16.0001 2H3.99346C3.44501 2 3.00006 2.44405 3.00006 2.9918V21.0082C3.00006 21.5447 3.44482 22 3.99346 22H20.0067C20.5552 22 21.0001 21.556 21.0001 21.0082V7ZM11.0001 9.5C11.0001 10.3284 10.3285 11 9.50006 11C8.67163 11 8.00006 10.3284 8.00006 9.5C8.00006 8.67157 8.67163 8 9.50006 8C10.3285 8 11.0001 8.67157 11.0001 9.5ZM17.5001 17H8.00006L13.5001 10L17.5001 17Z" fill="currentColor" />
  </svg>
);

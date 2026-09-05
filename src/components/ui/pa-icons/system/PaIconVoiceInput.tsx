import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconVoiceInput: React.FC<IPaSystemIconProps> = ({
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
    <path d="M8.63616 20.1685C6.83095 17.9362 5.74976 15.0943 5.74976 11.9998C5.74976 8.9053 6.83095 6.0634 8.63616 3.8311L10.1922 5.0879C8.66466 6.9767 7.74976 9.3814 7.74976 11.9998C7.74976 14.6182 8.66466 17.0229 10.1922 18.9117L8.63616 20.1685ZM12.5261 17.0267C11.4151 15.653 10.7498 13.9041 10.7498 11.9998C10.7498 10.0955 11.4151 8.3466 12.5261 6.9729L14.082 8.2296C13.2488 9.2599 12.7498 10.5716 12.7498 11.9998C12.7498 13.428 13.2488 14.7397 14.082 15.7699L12.5261 17.0267Z" fill="currentColor" />
    <circle cx="16.7503" cy="11.9999" r="1.5" fill="currentColor" />
  </svg>
);

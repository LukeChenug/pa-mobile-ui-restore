import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconAiMark: React.FC<IPaSystemIconProps> = ({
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
    <path d="M8.87793 5.30149C9.32293 4.63394 10.328 4.64541 10.7578 5.32298L10.8408 5.47825L16.1504 17.4734C16.5903 18.4676 15.5052 19.4467 14.5615 18.907L8.9209 15.6784C7.69714 14.978 6.136 15.4213 5.46387 16.6609L4.30664 18.7966L2.63086 17.8874L3.78906 15.7527C4.97107 13.5728 7.71508 12.7924 9.86719 14.0241L13.4463 16.072L9.78906 7.81321L7.83984 11.9675L6.11426 11.1579L8.79199 5.45579L8.87793 5.30149Z" fill="currentColor" />
    <path d="M20.5312 18.8142H18.6992V5.05344H20.5312V18.8142Z" fill="currentColor" />
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconDeleteFilled: React.FC<IPaSystemIconProps> = ({
  size = PA_SYSTEM_ICON_DEFAULT_SIZE,
  className,
  style,
  ...rest
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    fill="none"
    width={size}
    height={size}
    className={classNames(rootStyles.svg, className)}
    style={style}
    aria-hidden
    focusable={false}
    {...rest}
  >
    <rect x="0.5" y="0.5" width="63" height="63" rx="15.5" fill="white" />
    <rect x="0.5" y="0.5" width="63" height="63" rx="15.5" stroke="#D1D9E3" />
    <path d="M27 26V23C27 22.4477 27.4477 22 28 22H36C36.5523 22 37 22.4477 37 23V26H42V28H40V41C40 41.5523 39.5523 42 39 42H25C24.4477 42 24 41.5523 24 41V28H22V26H27ZM33.4142 33.9997L35.182 32.232L33.7678 30.8178L32 32.5855L30.2322 30.8178L28.818 32.232L30.5858 33.9997L28.818 35.7675L30.2322 37.1817L32 35.4139L33.7678 37.1817L35.182 35.7675L33.4142 33.9997ZM29 24V26H35V24H29Z" fill="currentColor" />
  </svg>
);

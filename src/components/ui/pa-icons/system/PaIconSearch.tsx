import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconSearch: React.FC<IPaSystemIconProps> = ({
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
    <path d="M10.9066 2.3999C15.6022 2.3999 19.4132 6.21085 19.4132 10.9065C19.4132 15.6021 15.6022 19.4131 10.9066 19.4131C6.21097 19.4131 2.40002 15.6021 2.40002 10.9065C2.40002 6.21085 6.21097 2.3999 10.9066 2.3999ZM10.9066 17.5227C14.5621 17.5227 17.5228 14.5619 17.5228 10.9065C17.5228 7.25101 14.5621 4.29025 10.9066 4.29025C7.25113 4.29025 4.29037 7.25101 4.29037 10.9065C4.29037 14.5619 7.25113 17.5227 10.9066 17.5227ZM18.9267 17.5899L21.6 20.2632L20.2634 21.5999L17.59 18.9266L18.9267 17.5899Z" fill="currentColor" />
  </svg>
);

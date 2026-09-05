import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconFolder: React.FC<IPaSystemIconProps> = ({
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
    <path d="M21.6 11.04V19.68C21.6 20.2102 21.1702 20.64 20.64 20.64H3.36002C2.82984 20.64 2.40002 20.2102 2.40002 19.68V11.04H21.6ZM21.6 9.11999H2.40002V4.31999C2.40002 3.7898 2.82984 3.35999 3.36002 3.35999H10.4777L12.3977 5.27999H20.64C21.1702 5.27999 21.6 5.7098 21.6 6.23999V9.11999Z" fill="currentColor" />
  </svg>
);

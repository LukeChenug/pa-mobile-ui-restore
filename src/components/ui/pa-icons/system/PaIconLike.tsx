import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconLike: React.FC<IPaSystemIconProps> = ({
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
    <path d="M20.2424 4.51493C22.5051 6.78229 22.5828 10.3946 20.4784 12.7506L11.9997 21.2426L3.5212 12.7506C1.41687 10.3946 1.49553 6.77658 3.75718 4.51493C5.51527 2.75683 8.09297 2.31786 10.2603 3.19801L6.34297 7.116L7.75718 8.53021L11.9998 4.28757L11.987 4.27374C11.9916 4.27785 11.9962 4.28197 12.0008 4.2861C14.3498 2.17757 17.9798 2.24757 20.2424 4.51493Z" fill="currentColor" />
  </svg>
);

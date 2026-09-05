import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconMessage: React.FC<IPaSystemIconProps> = ({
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
    <path d="M6.67639 18.1537L2.40002 21.5999V3.38452C2.40002 2.84073 2.82984 2.3999 3.36002 2.3999H20.64C21.1702 2.3999 21.6 2.84073 21.6 3.38452V17.1691C21.6 17.7129 21.1702 18.1537 20.64 18.1537H6.67639ZM6.01233 16.1845H19.68V4.36913H4.32002V17.5483L6.01233 16.1845ZM8.16002 9.29221H15.84V11.2614H8.16002V9.29221Z" fill="currentColor" />
  </svg>
);

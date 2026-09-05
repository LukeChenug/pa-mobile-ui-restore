import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconChangeIcon: React.FC<IPaSystemIconProps> = ({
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
    <path d="M19.0005 3C20.1001 3.00027 20.9997 3.89989 21 4.99951V19.0005C20.9997 20.1001 20.1001 20.9997 19.0005 21H4.99951C3.89989 20.9997 3.00027 20.1001 3 19.0005V4.99951C3.00027 3.89989 3.89989 3.00027 4.99951 3H19.0005ZM11.1401 15.7295L9 13.1397L6 16.9995H18L14.1401 11.8594L11.1401 15.7295ZM8.625 7.5C8.00368 7.5 7.5 8.00368 7.5 8.625C7.5 9.24632 8.00368 9.75 8.625 9.75C9.24632 9.75 9.75 9.24632 9.75 8.625C9.75 8.00368 9.24632 7.5 8.625 7.5Z" fill="currentColor" />
  </svg>
);

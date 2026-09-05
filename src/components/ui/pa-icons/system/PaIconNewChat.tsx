import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconNewChat: React.FC<IPaSystemIconProps> = ({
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
    <path d="M14.0989 4.67432C13.9179 5.19813 13.8184 5.76151 13.8184 6.34874C13.8184 9.123 16.0163 11.372 18.7276 11.372C19.3015 11.372 19.8521 11.2702 20.364 11.085V17.2325C20.364 17.6949 19.9977 18.0697 19.5458 18.0697H14.1868L12.182 20.9999L10.1772 18.0697H4.8182C4.36632 18.0697 4 17.6949 4 17.2325V5.51153C4.00002 5.04917 4.36633 4.67432 4.8182 4.67432H14.0989Z" fill="currentColor" />
    <rect x="17.9016" y="9.44336" width="6" height="1.5" transform="rotate(-90 17.9016 9.44336)" fill="currentColor" />
    <rect x="15.6516" y="5.69336" width="6" height="1.5" fill="currentColor" />
  </svg>
);

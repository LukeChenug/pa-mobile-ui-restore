import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconQueueLoading: React.FC<IPaSystemIconProps> = ({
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
    <path d="M15.4043 19.7392L13.5856 19.8048L13.4157 15.1583L15.2321 15.0915L15.4043 19.7392ZM11.6813 16.6935L8.15396 19.725L6.96919 18.3447L10.4954 15.3142L11.6813 16.6935ZM19.9336 14.0801L18.852 15.5427L15.1137 12.7782L16.1954 11.3169L19.9336 14.0801ZM8.5524 13.1298L8.2149 14.9169L3.64575 14.0508L3.98443 12.2638L8.5524 13.1298ZM9.05044 10.2481L7.44262 11.0978L5.27114 6.98681L6.88012 6.13721L9.05044 10.2481ZM18.8039 8.76573L14.3122 9.96689L13.8411 8.20908L18.334 7.00791L18.8039 8.76573ZM13.4742 4.57978L11.6133 8.84073L9.94575 8.11299L11.8079 3.85205L13.4742 4.57978Z" fill="currentColor" />
  </svg>
);

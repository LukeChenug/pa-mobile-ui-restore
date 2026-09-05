import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconEdit: React.FC<IPaSystemIconProps> = ({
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
    <path d="M9.24264 18.9852H21V20.9853H3V16.7426L12.8995 6.84306L17.1421 11.0857L9.24264 18.9852ZM14.3137 5.42886L16.4351 3.30753C16.8257 2.91702 17.4586 2.91702 17.8492 3.30753L20.6777 6.13596C21.0683 6.52649 21.0683 7.15965 20.6777 7.55018L18.5564 9.67149L14.3137 5.42886Z" fill="currentColor" />
  </svg>
);

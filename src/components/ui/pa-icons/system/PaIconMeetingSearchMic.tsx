import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconMeetingSearchMic: React.FC<IPaSystemIconProps> = ({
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
    <path
      d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
      fill="#2B2D28"
      stroke="white"
      strokeWidth="0.652178"
    />
    <path
      d="M12 7.26709C13.1881 7.26709 14.1513 8.23028 14.1513 9.41836V11.1394C14.1513 12.3275 13.1881 13.2907 12 13.2907C10.8119 13.2907 9.84872 12.3275 9.84872 11.1394V9.41836C9.84872 8.23028 10.8119 7.26709 12 7.26709ZM8.15137 11.5696H9.0187C9.22748 13.0292 10.4827 14.1511 12 14.1511C13.5173 14.1511 14.7725 13.0292 14.9813 11.5696H15.8486C15.6503 13.3645 14.2251 14.7896 12.4302 14.9881V16.7327H11.5698V14.9881C9.77489 14.7896 8.34976 13.3645 8.15137 11.5696Z"
      fill="white"
    />
  </svg>
);

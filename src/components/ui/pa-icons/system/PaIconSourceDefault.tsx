import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconSourceDefault: React.FC<IPaSystemIconProps> = ({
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
    <path d="M12 19C10.6155 19 9.26215 18.5895 8.11101 17.8203C6.95986 17.0511 6.06266 15.9579 5.53284 14.6788C5.00303 13.3997 4.86441 11.9922 5.1345 10.6344C5.4046 9.2765 6.07128 8.02922 7.05025 7.05025C8.02922 6.07128 9.2765 5.4046 10.6344 5.1345C11.9922 4.86441 13.3997 5.00303 14.6788 5.53284C15.9579 6.06266 17.0511 6.95986 17.8203 8.11101C18.5895 9.26215 19 10.6155 19 12" stroke="currentColor" strokeWidth="2" />
    <path d="M12 15C11.4067 15 10.8266 14.8241 10.3333 14.4944C9.83994 14.1648 9.45542 13.6962 9.22836 13.1481C9.0013 12.5999 8.94189 11.9967 9.05764 11.4147C9.1734 10.8328 9.45912 10.2982 9.87868 9.87868C10.2982 9.45912 10.8328 9.1734 11.4147 9.05764C11.9967 8.94189 12.5999 9.0013 13.1481 9.22836C13.6962 9.45542 14.1648 9.83994 14.4944 10.3333C14.8241 10.8266 15 11.4067 15 12" stroke="currentColor" strokeWidth="2" />
    <path d="M13.1811 13.5552L15.2295 19.4826C15.2864 19.6471 15.5118 19.6655 15.5945 19.5123L16.8979 17.0986C16.9164 17.0643 16.9446 17.0362 16.9789 17.0177L19.3925 15.7143C19.5457 15.6316 19.5274 15.4061 19.3628 15.3493L13.4355 13.3008C13.2778 13.2464 13.1266 13.3975 13.1811 13.5552Z" fill="currentColor" />
  </svg>
);

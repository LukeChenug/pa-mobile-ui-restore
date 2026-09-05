import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconRecommendTag: React.FC<IPaSystemIconProps> = ({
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
    <path d="M13.125 17.6806H10.875V10.1807H13.125V17.6806Z" fill="currentColor" />
    <path d="M13.125 8.5708H10.875V6.3208H13.125V8.5708Z" fill="currentColor" />
    <path fillRule="evenodd" clipRule="evenodd" d="M12 0.375C18.4169 0.375 23.625 5.5831 23.625 12C23.625 18.417 18.4169 23.625 12 23.625C5.58311 23.625 0.375 18.417 0.375 12C0.375 5.5831 5.58311 0.375 12 0.375ZM12 2.29101C6.63622 2.29101 2.29101 6.63622 2.29101 12C2.29101 17.3638 6.63622 21.709 12 21.709C17.3637 21.709 21.709 17.3638 21.709 12C21.709 6.63622 17.3637 2.29101 12 2.29101Z" fill="currentColor" />
  </svg>
);

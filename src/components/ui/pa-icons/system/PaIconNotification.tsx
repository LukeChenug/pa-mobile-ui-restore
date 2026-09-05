import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconNotification: React.FC<IPaSystemIconProps> = ({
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
    <path d="M3.86801 15.0953C3.74645 15.2286 3.66622 15.3943 3.63709 15.5723C3.60797 15.7503 3.6312 15.9329 3.70396 16.0979C3.77672 16.263 3.89587 16.4033 4.04693 16.5019C4.19798 16.6004 4.37442 16.653 4.55479 16.6531H19.4442C19.6246 16.6532 19.801 16.6008 19.9522 16.5025C20.1033 16.4041 20.2227 16.2639 20.2956 16.099C20.3686 15.934 20.392 15.7515 20.3631 15.5734C20.3342 15.3954 20.2542 15.2296 20.1329 15.0962C18.8952 13.8204 17.583 12.4645 17.583 8.27787C17.583 6.79702 16.9948 5.37683 15.9477 4.32972C14.9006 3.2826 13.4804 2.69434 11.9995 2.69434C10.5186 2.69434 9.09846 3.2826 8.05134 4.32972C7.00423 5.37683 6.41597 6.79702 6.41597 8.27787C6.41597 12.4645 5.10291 13.8204 3.86801 15.0953Z" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10.3883 20.3752C10.5517 20.6582 10.7866 20.8931 11.0695 21.0564C11.3525 21.2198 11.6734 21.3058 12.0001 21.3058C12.3268 21.3058 12.6477 21.2198 12.9306 21.0564C13.2136 20.8931 13.4485 20.6582 13.6119 20.3752" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

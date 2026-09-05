import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconLanguage: React.FC<IPaSystemIconProps> = ({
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
    <path d="M12 22.1308C6.40488 22.1308 1.86914 17.595 1.86914 12C1.86914 6.40488 6.40488 1.86914 12 1.86914C17.595 1.86914 22.1308 6.40488 22.1308 12C22.1308 17.595 17.595 22.1308 12 22.1308ZM9.68005 19.7677C8.70487 17.6995 8.10703 15.4183 7.97532 13.013H3.95801C4.35931 16.2311 6.64725 18.8633 9.68005 19.7677ZM10.0049 13.013C10.1573 15.4838 10.8631 17.8046 12 19.8534C13.1368 17.8046 13.8427 15.4838 13.995 13.013H10.0049ZM20.0419 13.013H16.0246C15.8929 15.4183 15.2951 17.6995 14.3199 19.7677C17.3527 18.8633 19.6407 16.2311 20.0419 13.013ZM3.95801 10.9869H7.97532C8.10703 8.58161 8.70487 6.30045 9.68005 4.23222C6.64725 5.13668 4.35931 7.76885 3.95801 10.9869ZM10.0049 10.9869H13.995C13.8427 8.51622 13.1368 6.19527 12 4.14655C10.8631 6.19527 10.1573 8.51622 10.0049 10.9869ZM14.3199 4.23222C15.2951 6.30045 15.8929 8.58161 16.0246 10.9869H20.0419C19.6407 7.76885 17.3527 5.13668 14.3199 4.23222Z" fill="currentColor" />
  </svg>
);

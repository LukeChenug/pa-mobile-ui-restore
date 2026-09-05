import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconFileExcel: React.FC<IPaSystemIconProps> = ({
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
    <path d="M1.95771 1.97838L15.7672 0.00558977C16.0676 -0.0373084 16.3457 0.17136 16.3887 0.471669C16.3923 0.497397 16.3942 0.523356 16.3942 0.549347V23.4507C16.3942 23.754 16.1482 24 15.8449 24C15.8188 24 15.7929 23.9981 15.7672 23.9944L1.95771 22.0216C1.41652 21.9443 1.01453 21.4808 1.01453 20.9342V3.06588C1.01453 2.51919 1.41652 2.05569 1.95771 1.97838ZM17.4927 2.11311H21.8869C22.4936 2.11311 22.9854 2.60495 22.9854 3.21166V20.7884C22.9854 21.3951 22.4936 21.8869 21.8869 21.8869H17.4927V2.11311ZM10.0226 12L13.0985 7.60584H10.462L8.70434 10.1168L6.94666 7.60584H4.31016L7.38609 12L4.31016 16.3942H6.94666L8.70434 13.8833L10.462 16.3942H13.0985L10.0226 12Z" fill="currentColor" />
  </svg>
);

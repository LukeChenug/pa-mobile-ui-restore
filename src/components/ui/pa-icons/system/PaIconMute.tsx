import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconMute: React.FC<IPaSystemIconProps> = ({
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
    <path d="M9.41189 7.00183L5.85923 9.90858H2.09153V14.0916H5.85923L9.41189 16.9983V7.00183ZM5.11263 16.1832H1.04577C0.46821 16.1832 0 15.715 0 15.1374V8.86278C0 8.28522 0.46821 7.81702 1.04577 7.81702H5.11263L10.6494 3.28691C10.8729 3.10405 11.2023 3.13699 11.3852 3.36049C11.4617 3.45391 11.5034 3.5709 11.5034 3.6916V20.3085C11.5034 20.5973 11.2693 20.8314 10.9805 20.8314C10.8599 20.8314 10.7428 20.7897 10.6494 20.7132L5.11263 16.1832ZM20.3027 12.0001L24 15.6974L22.5211 17.1763L18.8238 13.479L15.1265 17.1763L13.6476 15.6974L17.3449 12.0001L13.6476 8.30274L15.1265 6.8238L18.8238 10.5212L22.5211 6.8238L24 8.30274L20.3027 12.0001Z" fill="currentColor" />
  </svg>
);

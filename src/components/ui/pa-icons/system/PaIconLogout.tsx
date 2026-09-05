import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconLogout: React.FC<IPaSystemIconProps> = ({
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
    <path d="M10.5999 2.60303V3.75342V4.90381H5.7855H5.10288V5.58643V18.4145V19.0971H5.7855H10.5999V20.2475V21.3969H5.7855H2.80112V18.4145V5.58643V2.60303L5.7855 2.60303H10.5999Z" fill="currentColor" />
    <path d="M19.1299 11L19.9198 12L19.1299 13H7.91978L7.91978 12.0002L7.91978 11H19.1299Z" fill="currentColor" />
    <path d="M15.248 7L20.3337 12.0857L15.248 17.1714" stroke="currentColor" strokeWidth="2" />
  </svg>
);

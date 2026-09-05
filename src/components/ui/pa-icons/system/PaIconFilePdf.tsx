import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconFilePdf: React.FC<IPaSystemIconProps> = ({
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
    <path d="M3.99838 2C3.44737 2 2.99988 2.44405 2.99988 2.9918V21.0082C2.99988 21.5447 3.44464 22 3.99328 22H20.0065C20.555 22 20.9999 21.549 20.9999 20.9925L20.9996 7.00001L15.9999 2H3.99838ZM10.4999 7.50001H12.4999C12.4999 9.98996 14.6435 12.6604 17.3161 13.5513L16.8585 15.49C13.7233 15.0421 10.482 16.3804 7.55459 18.3321L6.37519 16.7191C7.46138 15.8502 8.50282 14.3757 9.27488 12.6534C10.0442 10.9373 10.4999 9.07751 10.4999 7.50001ZM11.0999 13.4716C11.3672 12.8752 11.6042 12.2563 11.8036 11.6285C12.2753 12.3531 12.8552 13.0182 13.5101 13.5953C12.5283 13.7711 11.5665 14.0596 10.6352 14.4276C10.7999 14.1143 10.955 13.7948 11.0999 13.4716Z" fill="currentColor" />
  </svg>
);

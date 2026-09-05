import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconHome: React.FC<IPaSystemIconProps> = ({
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
    <path d="M12.5535 3.36903C12.2224 3.13252 11.7776 3.13252 11.4465 3.36903L2.39999 9.83081L3.50698 11.3805L11.9999 5.31415L20.493 11.3805L21.6 9.83081L12.5535 3.36903ZM19.2193 12.8917L12.5535 8.13034C12.2224 7.89384 11.7776 7.89384 11.4465 8.13034L4.78065 12.8917C4.53041 13.0704 4.38188 13.359 4.38188 13.6665V19.8563C4.38188 20.3822 4.80822 20.8085 5.33414 20.8085H18.6658C19.1917 20.8085 19.6181 20.3822 19.6181 19.8563V13.6665C19.6181 13.359 19.4696 13.0704 19.2193 12.8917ZM6.28641 18.904V14.1566L11.9999 10.0755L17.7135 14.1566V18.904H6.28641Z" fill="currentColor" />
  </svg>
);

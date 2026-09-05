import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconSound: React.FC<IPaSystemIconProps> = ({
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
    <path d="M13.8213 1.88086H16.6543V4.71289V17.3649H16.8916H17.4649H18.0381H18.2764V12.9102V10.0781H22.1192V11.0889V12.0997H20.2979C20.2979 12.0997 20.298 12.6953 20.2979 12.9102V16.5538V19.3868H17.4649H14.6319V16.5538V4.71289V3.90234C14.6319 3.90234 14.0362 3.90234 13.8213 3.90234C13.6065 3.90247 13.0108 3.90234 13.0108 3.90234V4.71289V19.2871V22.1192H10.1778H7.34579V19.2871V7.44629V6.63477H6.53525H5.72372V7.44629V11.0889V13.9209H1.88074L1.88095 12.9102V11.8995H3.70224V11.0889V7.44629V4.61328H6.53525H9.36825V7.44629V19.2871V20.0977H10.1778H10.9884V19.2871V4.71289V1.88086H13.8213Z" fill="currentColor" />
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconScheduleChevrons: React.FC<IPaSystemIconProps> = ({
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
    <path d="M16.8159 14.6787L17.8364 15.7002L17.9243 15.7881L17.8364 15.877L12.0903 21.624L12.0015 21.7119L11.9126 21.624L6.16455 15.876L6.07666 15.7871L6.16455 15.6982L7.18408 14.6787L7.27295 14.5908L11.9995 19.3174L16.6392 14.6787L16.7271 14.5908L16.8159 14.6787Z" fill="currentColor" stroke="currentColor" strokeWidth="0.25" />
    <path d="M12.0903 1.91113L17.8364 7.6582L17.9243 7.74707L17.8364 7.83496L16.8159 8.85645L16.7271 8.94434L11.9995 4.2168L7.36084 8.85645L7.27295 8.94434L7.18408 8.85645L6.16455 7.83691L6.07666 7.74805L6.16455 7.65918L11.9126 1.91113L12.0015 1.82324L12.0903 1.91113Z" fill="currentColor" stroke="currentColor" strokeWidth="0.25" />
  </svg>
);

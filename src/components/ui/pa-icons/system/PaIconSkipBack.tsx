import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconSkipBack: React.FC<IPaSystemIconProps> = ({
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
    <path d="M7.624 11.5839L18.2227 4.5182C18.4524 4.365 18.7629 4.4271 18.916 4.6568C18.9708 4.739 19 4.8355 19 4.9342L19 19.0657C19 19.3418 18.7761 19.5657 18.5 19.5657C18.4013 19.5657 18.3048 19.5365 18.2226 19.4817L7.624 12.416C7.3943 12.2628 7.3322 11.9523 7.4854 11.7226C7.522 11.6677 7.5691 11.6205 7.624 11.5839Z" fill="currentColor" />
    <rect x="7" y="20" width="2" height="16" transform="rotate(-180 7 20)" fill="currentColor" />
  </svg>
);

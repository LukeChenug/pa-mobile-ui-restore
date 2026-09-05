import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconLanguageChevron: React.FC<IPaSystemIconProps> = ({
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
    <path d="M9.95593 6.40151L4.85799 11.8685L4.73424 12.0011L4.85799 12.1315L9.95815 17.6006L8.61461 19.037L2.03833 12.0011L8.61461 4.96295L9.95593 6.40151ZM21.9616 12.0011L15.3853 19.037L14.044 17.5984L19.142 12.1337L19.2657 12.0011L19.142 11.8685L14.0418 6.39931L15.3853 4.96295L21.9616 12.0011Z" fill="currentColor" />
  </svg>
);

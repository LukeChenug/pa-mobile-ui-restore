import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconJumpPlay: React.FC<IPaSystemIconProps> = ({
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
    <path d="M12 22.0001C6.47716 22.0001 2.00001 17.5229 2.00001 12C2.00001 6.47715 6.47716 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5229 17.5228 22.0001 12 22.0001ZM10.6219 8.41459C10.5562 8.37079 10.479 8.34742 10.4 8.34742C10.1791 8.34742 10 8.52648 10 8.74741V15.2526C10 15.3317 10.0234 15.4088 10.0672 15.4745C10.1897 15.6584 10.4381 15.708 10.6219 15.5855L15.5008 12.3328C15.5447 12.3035 15.5824 12.2658 15.6118 12.2219C15.7343 12.0381 15.6847 11.7897 15.5008 11.6672L10.6219 8.41459Z" fill="currentColor" />
  </svg>
);

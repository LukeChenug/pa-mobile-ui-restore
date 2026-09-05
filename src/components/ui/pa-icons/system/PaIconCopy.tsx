import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconCopy: React.FC<IPaSystemIconProps> = ({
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
    <path d="M7.74981 6.9V4.35C7.74981 3.88056 8.13037 3.5 8.59981 3.5H18.7998C19.2693 3.5 19.6498 3.88056 19.6498 4.35V16.25C19.6498 16.7195 19.2693 17.1 18.7998 17.1H16.2498V19.6492C16.2498 20.1191 15.8674 20.5 15.394 20.5H5.20564C4.73298 20.5 4.34998 20.1221 4.34998 19.6492L4.35219 7.75074C4.35227 7.28089 4.73472 6.9 5.20798 6.9H7.74981ZM6.05203 8.6L6.05014 18.8H14.5498V8.6H6.05203ZM9.44981 6.9H16.2498V15.4H17.9498V5.2H9.44981V6.9Z" fill="currentColor" />
  </svg>
);

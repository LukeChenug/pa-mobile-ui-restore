import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconPlay: React.FC<IPaSystemIconProps> = ({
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
    <path d="M19.6554 12.5711L5.10605 22.2705C4.79065 22.4808 4.36449 22.3956 4.15421 22.0803C4.07905 21.9674 4.03894 21.835 4.03894 21.6995V2.30048C4.03894 1.9214 4.34624 1.61411 4.72532 1.61411C4.86082 1.61411 4.99331 1.65422 5.10605 1.72938L19.6554 11.4288C19.9707 11.6391 20.0559 12.0654 19.8456 12.3807C19.7954 12.4561 19.7307 12.5208 19.6554 12.5711Z" fill="currentColor" />
  </svg>
);

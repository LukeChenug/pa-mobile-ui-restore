import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconUndoSend: React.FC<IPaSystemIconProps> = ({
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
    <path d="M6.32843 7.97484L8.86396 10.5104L7.44975 11.9246L2.5 6.97484L7.44975 2.02509L8.86396 3.43931L6.32843 5.97484H13.5C17.9183 5.97484 21.5 9.55656 21.5 13.9749C21.5 18.3931 17.9183 21.9749 13.5 21.9749H4.5V19.9749H13.5C16.8137 19.9749 19.5 17.2886 19.5 13.9749C19.5 10.6611 16.8137 7.97484 13.5 7.97484H6.32843Z" fill="currentColor" />
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconFileTranslate: React.FC<IPaSystemIconProps> = ({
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
    <path d="M4.8 15.5V17.4999C4.79984 18.0045 4.99041 18.4906 5.3335 18.8605C5.67659 19.2306 6.14684 19.4571 6.65 19.4949L6.8 19.4999H9.8V21.4999H6.8C5.73913 21.4999 4.72172 21.0785 3.97157 20.3284C3.22143 19.5782 2.8 18.5609 2.8 17.4999V15.5H4.8ZM17.8 10.5L22.2 21.4999H20.045L18.844 18.4999H14.754L13.555 21.4999H11.401L15.8 10.5H17.8ZM16.8 13.385L15.553 16.5H18.045L16.8 13.385ZM7.8 2.5V4.5H11.8V11.5H7.8V14.5H5.8V11.5H1.8V4.5H5.8V2.5H7.8ZM16.8 3.5C17.8609 3.5 18.8783 3.92142 19.6284 4.67157C20.3786 5.42172 20.8 6.43913 20.8 7.5V9.5H18.8V7.5C18.8 7.23735 18.7483 6.97728 18.6477 6.73463C18.5472 6.49198 18.3999 6.2715 18.2142 6.08578C18.0285 5.90007 17.808 5.75275 17.5654 5.65224C17.3227 5.55173 17.0626 5.5 16.8 5.5H13.8V3.5H16.8ZM5.8 6.5H3.8V9.5H5.8V6.5ZM9.8 6.5H7.8V9.5H9.8V6.5Z" fill="currentColor" />
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconPersonalization: React.FC<IPaSystemIconProps> = ({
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
    <path d="M10.8454 6.67847C13.2082 6.67847 15.1243 8.55489 15.1243 10.8701V15.3436H11.6752V13.0345H12.7667V10.8701C12.7667 9.83061 11.9062 8.98754 10.8454 8.98754H10.0532V6.67847H10.8454Z" fill="currentColor" />
    <path fillRule="evenodd" clipRule="evenodd" d="M12.0006 1.26465C17.5467 1.26506 22.0429 5.67048 22.0432 11.1049V12.8941C22.0432 18.3287 17.5469 22.7349 12.0006 22.7353L11.4836 22.723C6.34799 22.4681 2.22958 18.4327 1.96947 13.4006L1.95691 12.8941V11.1049L1.96947 10.5994C2.23824 5.39964 6.6271 1.26465 12.0006 1.26465ZM12.0006 3.36455C7.63768 3.36455 4.10029 6.82997 4.10001 11.1049V12.8941C4.10001 17.1692 7.63751 20.6354 12.0006 20.6354C16.3633 20.635 19.9001 17.1689 19.9001 12.8941V11.1049C19.8998 6.83022 16.3631 3.36497 12.0006 3.36455Z" fill="currentColor" />
  </svg>
);

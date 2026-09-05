import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconKnowledgeGraph: React.FC<IPaSystemIconProps> = ({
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
    <g clipPath="url(#clip0_1166_4486)">
      <path d="M4 5.61133C4 5.33519 4.22386 5.11133 4.5 5.11133H9.20935L13.2094 7.90198H19.5C19.7761 7.90198 20 8.12583 20 8.40198V18.1598C20 18.4359 19.7761 18.6598 19.5 18.6598H4.5C4.22386 18.6598 4 18.4359 4 18.1598V5.61133Z" stroke="currentColor" strokeWidth="2" />
      <path d="M19.0283 5.6926L18.9054 5.97538C18.8861 6.02143 18.8537 6.06076 18.8122 6.08843C18.7706 6.1161 18.7218 6.13086 18.6719 6.13086C18.622 6.13086 18.5731 6.1161 18.5316 6.08843C18.4901 6.06076 18.4576 6.02143 18.4384 5.97538L18.3154 5.6926C18.0992 5.19236 17.7032 4.79127 17.2056 4.56849L16.8261 4.39912C16.7801 4.37796 16.7411 4.34405 16.7137 4.30141C16.6864 4.25877 16.6719 4.2092 16.6719 4.15856C16.6719 4.10792 16.6864 4.05834 16.7137 4.01571C16.7411 3.97307 16.7801 3.93916 16.8261 3.918L17.1846 3.75862C17.6947 3.52949 18.0975 3.11357 18.3099 2.59653L18.4369 2.29127C18.4555 2.24399 18.4879 2.20339 18.5299 2.17478C18.5719 2.14616 18.6215 2.13086 18.6724 2.13086C18.7232 2.13086 18.7729 2.14616 18.8149 2.17478C18.8569 2.20339 18.8893 2.24399 18.9079 2.29127L19.0343 2.59603C19.2466 3.11317 19.6492 3.52927 20.1592 3.75862L20.5182 3.9185C20.5641 3.93972 20.6029 3.97362 20.6302 4.01621C20.6574 4.05879 20.6719 4.10827 20.6719 4.15881C20.6719 4.20934 20.6574 4.25883 20.6302 4.30141C20.6029 4.34399 20.5641 4.3779 20.5182 4.39912L20.1382 4.56799C19.6407 4.79099 19.2444 5.19226 19.0283 5.6926Z" fill="currentColor" />
      <path d="M8 12H20" stroke="currentColor" strokeWidth="2" />
    </g>
    <defs>
      <clipPath>
        <rect width="24" height="24" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

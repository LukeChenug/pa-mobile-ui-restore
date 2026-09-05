import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from './defaults';
import rootStyles from './PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from './types';

export const PaIconFileWord: React.FC<IPaSystemIconProps> = ({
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
    <path d="M16.3943 4.09052H19.9096C20.395 4.09052 20.7885 4.48399 20.7885 4.96935V19.0307C20.7885 19.5161 20.395 19.9096 19.9096 19.9096H16.3943V4.09052ZM3.96629 3.98273L15.0139 2.4045C15.2542 2.37018 15.4767 2.53711 15.511 2.77736C15.5139 2.79794 15.5154 2.81871 15.5154 2.8395V21.1606C15.5154 21.4033 15.3187 21.6 15.076 21.6C15.0552 21.6 15.0345 21.5985 15.0139 21.5955L3.96629 20.0173C3.53333 19.9555 3.21174 19.5847 3.21174 19.1474V4.85273C3.21174 4.41538 3.53333 4.04458 3.96629 3.98273ZM11.1213 8.48469V12.8692L9.36359 11.1212L7.61543 12.8789L7.60592 8.48469H5.84825V15.5154H7.60592L9.36359 13.7577L11.1213 15.5154H12.8789V8.48469H11.1213Z" fill="currentColor" />
  </svg>
);

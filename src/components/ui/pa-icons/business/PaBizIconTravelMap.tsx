import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconTravelMap: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_458)">
      <path d="M3 4.79026C3 4.33259 3.41719 3.98835 3.86654 4.07526L9.53754 5.17203C9.66583 5.19684 9.79842 5.18668 9.92143 5.14262L14.6397 3.4524C14.8334 3.38299 15.0475 3.3988 15.229 3.49593L19.7699 5.92668C20.0066 6.05342 20.1544 6.30018 20.1544 6.56873L20.1544 18.8752C20.1544 19.4255 19.5676 19.777 19.0825 19.5173L15.229 17.4545C15.0475 17.3574 14.8334 17.3415 14.6397 17.411L9.92143 19.1012C9.79842 19.1452 9.66583 19.1554 9.53754 19.1306L3.58997 17.9803C3.24743 17.9141 3 17.6142 3 17.2653L3 4.79026Z" fill="url(#paint0_linear_1326_458)" />
    </g>
    <circle cx="16.5964" cy="8.76324" r="1.61834" stroke="#2B2D28" strokeWidth="1.21374" />
    <path d="M19.3471 17.9869L14.8157 15.8831L9.79883 17.8251" stroke="#2B2D28" strokeWidth="1.21374" />
    <path d="M4.17621 5.81194L9.6375 7.14462L14.978 5.04077" stroke="#2B2D28" strokeWidth="1.21374" />
    <path d="M4.29541 9.24902L8.66494 10.4198" stroke="black" strokeWidth="1.21376" />
    <path d="M4.29541 12.3233L8.66494 13.4941" stroke="black" strokeWidth="1.21376" />
    <defs>
      <filter id="filter0_n_1326_458" x="3" y="3.40973" width="17.1543" height="16.1948" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.1194400787353516 4.1194400787353516" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_458">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_458" x1="3.61266" y1="20.0911" x2="21.3512" y2="19.0809" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusReminders: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_350)">
      <path d="M11.9026 4.03442C15.2506 4.03442 17.9644 6.74822 17.9644 10.0962V17.2626H5.84082L5.84082 10.0962C5.84082 6.74822 8.55461 4.03442 11.9026 4.03442Z" fill="url(#paint0_linear_1326_350)" />
    </g>
    <path d="M11.9021 22C10.2882 22 8.97996 20.6918 8.97996 19.0779L8.97997 18.8096L14.8242 18.8096L14.8242 19.0779C14.8242 20.6918 13.516 22 11.9021 22Z" fill="#2B2D28" />
    <rect x="10.6001" y="2" width="2.60533" height="1.50862" fill="#2B2D28" />
    <path d="M4.63606 17.2627H19.3644C19.5944 17.2627 19.7808 17.4857 19.7808 17.7608C19.7808 18.0359 19.5944 18.2589 19.3644 18.2589H4.63606C4.40613 18.2589 4.21973 18.0359 4.21973 17.7608C4.21973 17.4857 4.40613 17.2627 4.63606 17.2627Z" fill="#2B2D28" />
    <path d="M16.1216 14.7398L15.0134 14.7398L15.0134 9.63818L16.1216 9.63818L16.1216 14.7398Z" fill="#2B2D28" />
    <defs>
      <filter id="filter0_n_1326_350" x="5.84082" y="4.03442" width="12.1235" height="13.2281" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.5373468399047852 4.5373468399047852" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_350">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_350" x1="5.84082" y1="4.03442" x2="16.2608" y2="18.4906" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
    </defs>
  </svg>
);

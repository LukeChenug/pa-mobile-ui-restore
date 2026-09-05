import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconTabExploreActive: React.FC<IPaSystemIconProps> = ({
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
    <path d="M10.879 18.4863L8.56689 22.491H15.7737" stroke="#2B2D28" strokeWidth="1.33492" />
    <g filter="url(#filter0_n_1326_28)">
      <rect x="20.5659" y="2.49109" width="17.799" height="17.799" rx="8.8995" transform="rotate(90 20.5659 2.49109)" fill="url(#paint0_linear_1326_28)" />
    </g>
    <path d="M12.214 4.24744C11.1446 4.24744 10.0873 4.47419 9.1119 4.91275C8.13652 5.3513 7.26522 5.99169 6.55547 6.79165C5.84572 7.59162 5.31366 8.53299 4.99439 9.55365C4.67512 10.5743 4.57589 11.6511 4.70325 12.7129" stroke="#2B2D28" strokeWidth="1.33492" />
    <defs>
      <filter id="filter0_n_1326_28" x="2.76709" y="2.49109" width="17.7988" height="17.799" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.7455291748046875 3.7455291748046875" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_28">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_28" x1="21.2016" y1="20.2901" x2="39.6094" y2="19.2666" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

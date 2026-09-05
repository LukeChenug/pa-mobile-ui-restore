import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconTabExploreInactive: React.FC<IPaSystemIconProps> = ({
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
    <path d="M11.2516 17.5442L8.93945 21.549H16.1463" stroke="#2B2D28" strokeWidth="1.33493" />
    <g filter="url(#filter0_n_1327_18)">
      <rect x="20.938" y="1.54907" width="17.7991" height="17.7991" rx="8.89954" transform="rotate(90 20.938 1.54907)" fill="url(#paint0_linear_1327_18)" />
    </g>
    <path d="M12.5861 3.30554C11.5167 3.30554 10.4594 3.5323 9.48399 3.97086C8.50861 4.40941 7.6373 5.0498 6.92755 5.84977C6.2178 6.64974 5.68574 7.59111 5.36646 8.61178C5.04719 9.63244 4.94796 10.7092 5.07532 11.771" stroke="#2B2D28" strokeWidth="1.33493" />
    <defs>
      <filter id="filter0_n_1327_18" x="3.13916" y="1.54907" width="17.7988" height="17.7991" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.7455136775970459 3.7455136775970459" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1327_18">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1327_18" x1="21.5737" y1="19.3481" x2="39.9816" y2="18.3247" gradientUnits="userSpaceOnUse">
        <stop stop-color="#AAAAAA" />
        <stop offset="1" stop-color="#838383" />
      </linearGradient>
    </defs>
  </svg>
);

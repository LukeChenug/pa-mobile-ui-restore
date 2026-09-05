import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconSearchDoc: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_494)">
      <path d="M1.81494 6.95233C1.81494 6.54712 2.14343 6.21863 2.54865 6.21863H21.0782C21.4834 6.21863 21.8119 6.54712 21.8119 6.95233V13.2176V16.4195C21.8119 16.6103 21.7376 16.7936 21.6047 16.9305L20.0884 18.493L18.68 19.9862C18.5414 20.1332 18.3483 20.2165 18.1463 20.2165H11.8134H2.54865C2.14343 20.2165 1.81494 19.888 1.81494 19.4828V6.95233Z" fill="url(#paint0_linear_1326_494)" />
    </g>
    <rect x="3.81543" y="16.0718" width="2.58677" height="2.56797" fill="#2B2D28" />
    <path d="M7.81445 7.32241L7.81445 4.49329" stroke="#2B2D28" strokeWidth="0.978276" />
    <path d="M15.8125 7.32241L15.8125 4.49329" stroke="#2B2D28" strokeWidth="0.978276" />
    <path d="M1.81504 9.48791L21.812 9.48792" stroke="#2B2D28" strokeWidth="0.978276" />
    <path d="M3.81432 13.218L15.8125 13.218" stroke="#2B2D28" strokeWidth="0.978276" />
    <path d="M17.7931 20.2327V16.1339L21.8149 16.1339" stroke="#2B2D28" strokeWidth="0.978276" />
    <defs>
      <filter id="filter0_n_1326_494" x="1.81494" y="6.21863" width="19.9971" height="13.9979" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.865487813949585 3.865487813949585" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_494">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_494" x1="1.81494" y1="6.21863" x2="10.6704" y2="25.3686" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
    </defs>
  </svg>
);

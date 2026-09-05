import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconExhibition: React.FC<IPaSystemIconProps> = ({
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
    <path d="M10.3164 5.14394L11.5262 3.04811C11.7951 2.5823 12.4674 2.58228 12.7364 3.04806L13.9464 5.14394" stroke="#2B2D28" strokeWidth="1.30996" />
    <g filter="url(#filter0_n_1326_159)">
      <rect x="19.0503" y="13.1798" width="13.9731" height="8.73316" rx="0.785984" transform="rotate(-180 19.0503 13.1798)" fill="url(#paint0_linear_1326_159)" />
    </g>
    <path d="M15.4639 8.98694L8.91845 8.98694" stroke="#2B2D28" strokeWidth="1.30996" />
    <circle cx="3.74663" cy="12.9175" r="1.74663" stroke="#2B2D28" strokeWidth="1.30996" />
    <circle cx="20.1666" cy="12.9175" r="1.74663" stroke="#2B2D28" strokeWidth="1.30996" />
    <path d="M3.74609 14.3148V22" stroke="#2B2D28" strokeWidth="1.30996" />
    <path d="M20.1655 14.3148V22" stroke="#2B2D28" strokeWidth="1.30996" />
    <path d="M4.0957 15.0128C8.81529 18.7063 15.4451 18.7063 20.1647 15.0128" stroke="#2B2D28" strokeWidth="1.30996" />
    <defs>
      <filter id="filter0_n_1326_159" x="5.07715" y="4.44666" width="13.9731" height="8.73315" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.816871166229248 3.816871166229248" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_159">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_159" x1="19.5493" y1="21.913" x2="33.9312" y2="20.6336" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconChapterAlt: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_521)">
      <path d="M4 2.75066C4 2.33646 4.33577 2.00069 4.74997 2.00069H10.8748L13.0639 2.00009C13.2629 2.00003 13.4537 2.07907 13.5944 2.21979L17.5299 6.15588C17.6705 6.29652 17.7495 6.48727 17.7495 6.68615V10.7504V18.7501C17.7495 19.1643 17.4138 19.5001 16.9996 19.5001H4.74997C4.33577 19.5001 4 19.1643 4 18.7501V2.75066Z" fill="url(#paint0_linear_1326_521)" />
    </g>
    <path d="M17.7495 7.0005L13.9996 7.0005C13.3093 7.0005 12.7497 6.44087 12.7497 5.75054L12.7497 2.00067" stroke="#2B2D28" strokeWidth="1.24996" />
    <path d="M5.25 12.0003H13.9997" stroke="#2B2D28" strokeWidth="1.28497" />
    <path d="M6.5 15.7502H15.2497" stroke="#2B2D28" strokeWidth="1.28497" />
    <path d="M20.2495 8.25043V20.75C20.2495 21.4403 19.6899 22 18.9996 22H6.5" stroke="#2B2D28" strokeWidth="1.24996" />
    <defs>
      <filter id="filter0_n_1326_521" x="4" y="2.00006" width="13.7495" height="17.5" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.0001373291015625 4.0001373291015625" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_521">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_521" x1="4.49105" y1="19.5001" x2="18.7277" y2="18.8782" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusVideomeeting: React.FC<IPaSystemIconProps> = ({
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
    <path d="M11.5107 8.2369V3.60279C11.5107 3.3326 11.7297 3.11365 11.9999 3.11365C12.2701 3.11365 12.489 3.3326 12.489 3.60279V8.2369C12.489 8.50709 12.2701 8.72604 11.9999 8.72604C11.7297 8.72604 11.5107 8.50709 11.5107 8.2369Z" fill="#2B2D28" />
    <g filter="url(#filter0_n_1326_384)">
      <path d="M2.73193 6.80038C2.73193 6.47592 2.99496 6.21289 3.31942 6.21289H20.6812C21.0056 6.21289 21.2687 6.47592 21.2687 6.80038V18.0298H2.73193V6.80038Z" fill="url(#paint0_linear_1326_384)" />
    </g>
    <path d="M10.5219 10.0941L7.4158 11.9728C7.34847 12.0135 7.25749 11.997 7.2126 11.9359C7.19655 11.9141 7.18799 11.8884 7.18799 11.8622V8.10486C7.18799 8.03144 7.25359 7.97192 7.33452 7.97192C7.36345 7.97192 7.39173 7.97969 7.4158 7.99425L10.5219 9.87289C10.5892 9.91362 10.6074 9.99617 10.5625 10.0572C10.5517 10.0718 10.5379 10.0844 10.5219 10.0941Z" fill="#2B2D28" />
    <path d="M12.0001 10.4529H18.2692C18.5393 10.4529 18.7583 10.6718 18.7583 10.942C18.7583 11.2122 18.5393 11.4312 18.2692 11.4312H12.0001C11.7302 11.4309 11.511 11.212 11.511 10.942C11.511 10.672 11.7302 10.4531 12.0001 10.4529Z" fill="#2B2D28" />
    <path d="M5.73231 13.2384H18.2692C18.5393 13.2384 18.7583 13.4574 18.7583 13.7275C18.7583 13.9977 18.5393 14.2167 18.2692 14.2167H5.73231C5.46212 14.2167 5.24316 13.9977 5.24316 13.7275C5.24316 13.4574 5.46212 13.2384 5.73231 13.2384Z" fill="#2B2D28" />
    <path d="M21.4575 18.0192C21.7277 18.0192 21.9466 18.2381 21.9466 18.5083C21.9465 18.7784 21.7276 18.9974 21.4575 18.9974H17.6876L18.0129 20.3374C18.0764 20.5998 17.9105 20.8397 17.6427 20.8739C17.3748 20.908 17.1057 20.7237 17.0419 20.4612L16.6862 18.9974H7.31363L6.958 20.4612C6.89417 20.7237 6.62511 20.908 6.35719 20.8739C6.08933 20.8397 5.92344 20.5998 5.987 20.3374L6.31228 18.9974H2.54237C2.27233 18.9974 2.05339 18.7783 2.05322 18.5083C2.05322 18.2382 2.27223 18.0192 2.54237 18.0192H21.4575Z" fill="#2B2D28" />
    <defs>
      <filter id="filter0_n_1326_384" x="2.73193" y="6.21289" width="18.5366" height="11.8169" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.8275852203369141 4.8275852203369141" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_384">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_384" x1="2.73193" y1="6.21289" x2="9.75107" y2="22.8802" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
    </defs>
  </svg>
);

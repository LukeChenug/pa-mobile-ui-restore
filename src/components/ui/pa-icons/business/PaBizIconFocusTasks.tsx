import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusTasks: React.FC<IPaSystemIconProps> = ({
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
    <g clipPath="url(#clip0_1326_6)">
      <g filter="url(#filter0_n_1326_6)">
        <rect x="2" y="6.44031" width="17.0815" height="13.3966" rx="0.911847" fill="url(#paint0_linear_1326_6)" />
      </g>
      <path d="M11.0497 9.23307L10.8746 9.6356C10.8472 9.70114 10.8011 9.75713 10.7419 9.79651C10.6828 9.8359 10.6133 9.85691 10.5423 9.85691C10.4712 9.85691 10.4017 9.8359 10.3426 9.79651C10.2834 9.75713 10.2373 9.70114 10.2099 9.6356L10.0349 9.23307C9.72705 8.521 9.16336 7.95007 8.455 7.63294L7.91486 7.39186C7.84933 7.36173 7.79382 7.31346 7.75491 7.25277C7.71599 7.19208 7.69531 7.12151 7.69531 7.04943C7.69531 6.97734 7.71599 6.90677 7.75491 6.84608C7.79382 6.78539 7.84933 6.73712 7.91486 6.707L8.42511 6.48013C9.15128 6.15398 9.72462 5.56193 10.027 4.82595L10.2078 4.39143C10.2342 4.32412 10.2803 4.26633 10.3401 4.2256C10.3999 4.18487 10.4706 4.16309 10.543 4.16309C10.6153 4.16309 10.686 4.18487 10.7458 4.2256C10.8056 4.26633 10.8517 4.32412 10.8782 4.39143L11.0582 4.82524C11.3603 5.56136 11.9334 6.15366 12.6594 6.48013L13.1704 6.70771C13.2357 6.73792 13.291 6.78618 13.3298 6.8468C13.3685 6.90741 13.3891 6.97784 13.3891 7.04978C13.3891 7.12172 13.3685 7.19215 13.3298 7.25277C13.291 7.31338 13.2357 7.36164 13.1704 7.39186L12.6295 7.63223C11.9213 7.94967 11.3579 8.52085 11.0504 9.23307" fill="#2B2D28" />
      <path d="M15.2726 11.979V13.1265H6.12061V11.979H15.2726Z" fill="#2B2D28" />
      <path d="M5.39305 11.979V13.1265H4.24219V11.979H5.39305Z" fill="#2B2D28" />
      <path d="M5.39305 14.9764V16.1239H4.24219V14.9764H5.39305Z" fill="#2B2D28" />
      <path d="M11.8547 14.9764V16.1239H6.12061V14.9764H11.8547Z" fill="#2B2D28" />
      <path d="M19.9288 11.8723L20.7355 12.6884L16.4316 16.9422L15.625 16.1261L19.9288 11.8723Z" fill="#2B2D28" />
      <path d="M20.9897 12.4428L20.1783 11.6314L21.1886 10.6211L22 11.4325L20.9897 12.4428Z" fill="#2B2D28" />
    </g>
    <defs>
      <filter id="filter0_n_1326_6" x="2" y="6.44031" width="17.0815" height="13.3966" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.2506535053253174 3.2506535053253174" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_6">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_6" x1="2" y1="6.44031" x2="11.0868" y2="23.979" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <clipPath id="clip0_1326_6">
        <rect width="20" height="20" fill="white" transform="translate(2 2)" />
      </clipPath>
    </defs>
  </svg>
);

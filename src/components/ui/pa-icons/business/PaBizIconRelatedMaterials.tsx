import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconRelatedMaterials: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_91)">
      <path d="M15.0465 4C15.4051 4 15.6958 4.2907 15.6958 4.64929L15.6958 15.731C15.6958 16.0896 15.4051 16.3803 15.0465 16.3803L2.64943 16.3803C2.29083 16.3803 2.00014 16.0896 2.00014 15.731L2.00014 4.64929C2.00014 4.2907 2.29083 4 2.64943 4L15.0465 4Z" fill="url(#paint0_linear_1326_91)" />
    </g>
    <g filter="url(#filter1_n_1326_91)">
      <path d="M19.9606 10.5193C20.3192 10.5193 20.6099 10.81 20.6099 11.1686L20.6099 19.1835C20.6099 19.5421 20.3192 19.8328 19.9606 19.8328L11.4227 19.8328C11.0641 19.8328 10.7734 19.5421 10.7734 19.1835L10.7734 11.1686C10.7734 10.81 11.0641 10.5193 11.4227 10.5193L19.9606 10.5193Z" fill="url(#paint1_linear_1326_91)" />
    </g>
    <path d="M13.5015 7.3479L4.18798 7.3479" stroke="#2B2D28" strokeWidth="1.08215" />
    <path d="M9.59619 10.5192L4.1891 10.5192" stroke="#2B2D28" strokeWidth="1.08215" />
    <path d="M18.3672 15.1755L12.9601 15.1755" stroke="#2B2D28" strokeWidth="1.08215" />
    <path d="M17.5684 9.04984H21.4179C21.7394 9.04984 22 9.31045 22 9.63193V13.7953" stroke="#2B2D28" strokeWidth="1.08215" />
    <defs>
      <filter id="filter0_n_1326_91" x="2" y="4" width="13.6958" height="12.3803" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.620415210723877 4.620415210723877" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_91">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_91" x="10.7734" y="10.5193" width="9.83643" height="9.31348" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.620415210723877 4.620415210723877" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_91">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_91" x1="2.00013" y1="4.44215" x2="2.64399" y2="17.2531" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_91" x1="10.7734" y1="10.8519" x2="11.2806" y2="20.4871" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

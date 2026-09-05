import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusBadminton: React.FC<IPaSystemIconProps> = ({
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
    <g clipPath="url(#clip0_1326_276)">
      <g filter="url(#filter0_n_1326_276)">
        <path d="M3.83203 7.56366C2.80404 6.53551 2.80405 4.86872 3.83205 3.84058C4.86324 2.80924 6.53634 2.81267 7.56329 3.84823L9.41725 5.71771L5.70151 9.43344L3.83203 7.56366Z" fill="url(#paint0_linear_1326_276)" />
        <path d="M3.83203 7.56366C2.80404 6.53551 2.80405 4.86872 3.83205 3.84058C4.86324 2.80924 6.53634 2.81267 7.56329 3.84823L9.41725 5.71771L5.70151 9.43344L3.83203 7.56366Z" fill="url(#paint1_linear_1326_276)" />
      </g>
      <g filter="url(#filter1_n_1326_276)">
        <path d="M10.7086 21.9035L6.90114 10.1005L10.0994 6.9022L21.9025 10.7096L21.8263 13.8317L18.7042 13.9079L17.8285 17.8296L13.9068 18.7053L13.8307 21.8274L10.7086 21.9035Z" fill="#858585" />
        <path d="M10.7086 21.9035L6.90114 10.1005L10.0994 6.9022L21.9025 10.7096L21.8263 13.8317L18.7042 13.9079L17.8285 17.8296L13.9068 18.7053L13.8307 21.8274L10.7086 21.9035Z" fill="url(#paint2_linear_1326_276)" />
      </g>
      <path d="M9.77218 6.04215L9.09304 5.363L5.36187 9.09417L6.04102 9.77332L9.77218 6.04215Z" fill="#2B2D28" />
      <mask id="mask0_1326_276" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="6" y="6" width="16" height="16">
        <path d="M10.7086 21.9035L6.90114 10.1005L10.0994 6.9022L21.9025 10.7096L21.8263 13.8317L18.7042 13.9079L17.8285 17.8296L13.9068 18.7053L13.8307 21.8274L10.7086 21.9035Z" fill="#858585" />
      </mask>
      <g mask="url(#mask0_1326_276)">
        <path d="M9.41223 5.0576L8.52189 5.41457L14.1191 19.4067L15.0086 19.0505L9.41223 5.0576Z" fill="#2B2D28" />
      </g>
    </g>
    <defs>
      <filter id="filter0_n_1326_276" x="3.06104" y="3.06934" width="6.35645" height="6.36414" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.0988574028015137 4.0988574028015137" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_276">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_276" x="6.90137" y="6.90222" width="15.001" height="15.0013" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.0988574028015137 4.0988574028015137" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_276">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_276" x1="5.9474" y1="8.99502" x2="9.37838" y2="5.18661" gradientUnits="userSpaceOnUse">
        <stop stop-color="#AAAAAA" />
        <stop offset="1" stop-color="#838383" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_276" x1="1.97021" y1="5.70215" x2="9.1336" y2="7.16617" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <linearGradient id="paint2_linear_1326_276" x1="2.90332" y1="14.0983" x2="21.3355" y2="19.4417" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <clipPath id="clip0_1326_276">
        <rect width="20" height="20" fill="white" transform="translate(2 2)" />
      </clipPath>
    </defs>
  </svg>
);

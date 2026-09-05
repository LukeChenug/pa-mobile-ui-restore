import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusDocs: React.FC<IPaSystemIconProps> = ({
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
    <g clipPath="url(#clip0_1326_334)">
      <g filter="url(#filter0_n_1326_334)">
        <path d="M3.81299 2.71368C3.81299 2.31989 4.13222 2.00066 4.52601 2.00066H10.4596L12.5811 2.00008C12.7703 2.00003 12.9517 2.07517 13.0855 2.20896L16.8974 6.0215C17.0311 6.15522 17.1062 6.33656 17.1062 6.52564V10.46V18.2063C17.1062 18.6001 16.787 18.9194 16.3932 18.9194H4.52601C4.13222 18.9194 3.81299 18.6001 3.81299 18.2063V2.71368Z" fill="url(#paint0_linear_1326_334)" />
      </g>
      <path d="M13.4812 6.16991L17.1064 6.16991L17.1064 7.49715L13.4812 7.49715C12.4472 7.49715 11.6095 6.65946 11.6095 5.62553L11.6095 2.00024L12.9368 2.00024L12.9368 5.62553C12.9368 5.92645 13.1802 6.16991 13.4812 6.16991Z" fill="#2B2D28" />
      <path d="M13.767 11.0046V12.3319H5.30713V11.0046H13.767Z" fill="#2B2D28" />
      <path d="M14.9745 14.6302V15.9575H6.51465V14.6302H14.9745Z" fill="#2B2D28" />
      <path d="M18.8595 20.1285V8.04333H20.1868V20.1285C20.1866 21.1621 19.3488 21.9999 18.3151 22.0001H6.22998V20.6729H18.3151C18.6158 20.6727 18.8593 20.4291 18.8595 20.1285Z" fill="#2B2D28" />
    </g>
    <defs>
      <filter id="filter0_n_1326_334" x="3.81299" y="2.00012" width="13.2935" height="16.9192" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="2.6669533252716064 2.6669533252716064" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_334">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_334" x1="3.81299" y1="2" x2="17.6527" y2="18.4599" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <clipPath id="clip0_1326_334">
        <rect width="20" height="20" fill="white" transform="translate(2 2)" />
      </clipPath>
    </defs>
  </svg>
);

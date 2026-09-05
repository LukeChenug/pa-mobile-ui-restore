import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusBoxing: React.FC<IPaSystemIconProps> = ({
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
    <g clipPath="url(#clip0_1326_244)">
      <g filter="url(#filter0_n_1326_244)">
        <path d="M18.7565 7.39795C18.7562 4.57562 15.435 2.09013 12.4501 2.08984C9.46481 2.08984 5.24268 3.99059 5.24268 7.39795V8.47782C5.24273 9.87106 5.95007 11.5032 7.04452 12.2803V13.133C7.04452 15.4788 7.71682 17.383 10.1978 17.3922L15.1352 17.4055C17.6298 17.4146 18.7565 15.0645 18.7565 7.39795Z" fill="url(#paint0_linear_1326_244)" />
      </g>
      <g filter="url(#filter1_n_1326_244)">
        <path d="M12.451 11.0993C13.4451 11.0993 14.251 11.9051 14.2511 12.8992C14.2513 13.8947 13.4435 14.7014 12.4479 14.6998L7.03549 14.6908C6.04486 14.6891 5.24267 13.8856 5.24267 12.895C5.24267 11.9032 6.04671 11.0991 7.03852 11.0992L12.451 11.0993Z" fill="url(#paint1_linear_1326_244)" />
      </g>
      <path d="M16.9964 9.29782C16.9961 10.7574 16.0154 11.9846 14.6781 12.3657C14.7192 12.5375 14.744 12.7164 14.744 12.9006C14.7439 14.1667 13.717 15.1935 12.4509 15.1938H9.74877V14.2115H12.4509C13.1743 14.2112 13.7616 13.6241 13.7618 12.9006C13.7615 12.1772 13.1743 11.5913 12.4509 11.591H6.14355V10.6075H12.4509C13.1733 10.6077 13.8165 10.9427 14.2367 11.465C15.2496 11.2629 16.0139 10.3701 16.0141 9.29782V7.94617H16.9964V9.29782Z" fill="#2B2D28" />
      <g filter="url(#filter2_n_1326_244)">
        <path d="M16.5041 18.3068C16.7528 18.3068 16.9545 18.5084 16.9545 18.7572L16.955 21.4584C16.955 21.7077 16.7527 21.9096 16.5034 21.909L8.39518 21.8887C8.14684 21.8881 7.94585 21.6866 7.94585 21.4382L7.94585 18.7569C7.94585 18.5081 8.14754 18.3064 8.39633 18.3064L16.5041 18.3068Z" fill="url(#paint2_linear_1326_244)" />
      </g>
    </g>
    <defs>
      <filter id="filter0_n_1326_244" x="5.24268" y="2.08984" width="13.5137" height="15.3157" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.5774784088134766 3.5774784088134766" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_244">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_244" x="5.24268" y="11.0991" width="9.0083" height="3.60059" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.5774784088134766 3.5774784088134766" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_244">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter2_n_1326_244" x="7.9458" y="18.3064" width="9.00928" height="3.60254" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.5774784088134766 3.5774784088134766" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_244">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_244" x1="5.24268" y1="2.08984" x2="17.4447" y2="18.3877" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_244" x1="5.47466" y1="11.4296" x2="5.54773" y2="14.9335" gradientUnits="userSpaceOnUse">
        <stop stop-color="#AAAAAA" />
        <stop offset="1" stop-color="#838383" />
      </linearGradient>
      <linearGradient id="paint2_linear_1326_244" x1="8.17828" y1="18.8021" x2="8.3426" y2="24.0551" gradientUnits="userSpaceOnUse">
        <stop stop-color="#AAAAAA" />
        <stop offset="1" stop-color="#838383" />
      </linearGradient>
      <clipPath id="clip0_1326_244">
        <rect width="20" height="20" fill="white" transform="translate(2 2)" />
      </clipPath>
    </defs>
  </svg>
);

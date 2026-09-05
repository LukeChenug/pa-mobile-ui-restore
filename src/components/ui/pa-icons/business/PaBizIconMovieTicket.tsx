import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconMovieTicket: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_447)">
      <path d="M18.6533 2C19.0675 2 19.4033 2.3358 19.4033 2.75V7.28729C19.4033 7.61914 19.1766 7.90043 18.8944 8.07502C18.2902 8.44878 17.8877 9.11726 17.8877 9.87988C17.8878 10.6423 18.2904 11.3096 18.8945 11.6829C19.1767 11.8574 19.4033 12.1386 19.4033 12.4704V16.4014C19.4031 16.8154 19.0674 17.1514 18.6533 17.1514H5.00195C4.58798 17.1513 4.25218 16.8153 4.25195 16.4014V12.4682C4.25195 12.137 4.47782 11.8561 4.7593 11.6815C5.36194 11.3078 5.76361 10.6412 5.76367 9.87988C5.76367 9.11838 5.36212 8.45057 4.75938 8.07642C4.47792 7.90171 4.25195 7.62076 4.25195 7.28948V2.75C4.25195 2.33587 4.58785 2.00011 5.00195 2H18.6533Z" fill="url(#paint0_linear_1326_447)" />
    </g>
    <g filter="url(#filter1_n_1326_447)">
      <rect x="19.333" y="22" width="15.3329" height="3.99989" rx="0.74998" transform="rotate(-180 19.333 22)" fill="url(#paint1_linear_1326_447)" />
    </g>
    <path d="M4.66748 17.3342L6.4591 18.3342L8.25072 17.3342L10.0423 18.3342L11.834 17.3342L13.6256 18.3342L15.4172 17.3342L17.2088 18.3342L19.0004 17.3342" stroke="#2B2D28" strokeWidth="1.24995" />
    <path d="M11.665 9.33435L6.9985 9.33435" stroke="#2B2D28" strokeWidth="1.24995" />
    <path d="M16.333 6.0014L6.99992 6.0014" stroke="#2B2D28" strokeWidth="1.24995" />
    <rect x="13.999" y="11.0003" width="2.99992" height="2.99992" rx="0.333324" fill="#2B2D28" />
    <defs>
      <filter id="filter0_n_1326_447" x="4.25195" y="2" width="15.1514" height="15.1514" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.0001068115234375 4.0001068115234375" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_447">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_447" x="4" y="18.0001" width="15.333" height="3.99988" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.0001068115234375 4.0001068115234375" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_447">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_447" x1="4.79307" y1="17.1514" x2="20.4627" y2="16.2802" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_447" x1="19.8806" y1="25.9999" x2="35.0959" y2="22.7571" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

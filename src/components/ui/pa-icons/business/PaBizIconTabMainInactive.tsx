import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconTabMainInactive: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1327_6)">
      <rect x="1.8374" y="8.32556" width="11" height="9.99998" rx="0.421048" fill="url(#paint0_linear_1327_6)" />
    </g>
    <g filter="url(#filter1_n_1327_6)">
      <rect x="16.8374" y="8.32556" width="4.99999" height="9.99998" rx="0.421048" fill="url(#paint1_linear_1327_6)" />
    </g>
    <path d="M7.55041 11.4533L7.30441 12.0193C7.26597 12.1114 7.20111 12.1902 7.11801 12.2456C7.03491 12.3009 6.93728 12.3305 6.83741 12.3305C6.73755 12.3305 6.63992 12.3009 6.55682 12.2456C6.47372 12.1902 6.40886 12.1114 6.37042 12.0193L6.12442 11.4533C5.6919 10.452 4.8998 9.64921 3.90442 9.20329L3.14542 8.86429C3.05334 8.82193 2.97534 8.75406 2.92066 8.66872C2.86598 8.58338 2.83691 8.48415 2.83691 8.38279C2.83691 8.28143 2.86598 8.1822 2.92066 8.09686C2.97534 8.01152 3.05334 7.94365 3.14542 7.90129L3.86242 7.58229C4.88282 7.12367 5.68847 6.29118 6.11342 5.2563L6.36742 4.6453C6.40458 4.55065 6.46939 4.4694 6.5534 4.41212C6.63741 4.35485 6.73674 4.32422 6.83841 4.32422C6.94009 4.32422 7.03941 4.35485 7.12343 4.41212C7.20744 4.4694 7.27225 4.55065 7.30941 4.6453L7.56241 5.2553C7.9869 6.29037 8.7922 7.12323 9.81241 7.58229L10.5304 7.90229C10.6222 7.94477 10.6999 8.01263 10.7544 8.09787C10.8089 8.1831 10.8378 8.28214 10.8378 8.38329C10.8378 8.48444 10.8089 8.58348 10.7544 8.66872C10.6999 8.75395 10.6222 8.82181 10.5304 8.86429L9.77041 9.20229C8.77522 9.64865 7.98348 10.4518 7.55141 11.4533" fill="#2B2D28" />
    <path d="M14.8374 19.8236V6.82361M14.8374 19.8236H17.3374M14.8374 19.8236H12.3374M14.8374 6.82361H11.8374M14.8374 6.82361H17.3374" stroke="#2B2D28" strokeWidth="1.2759" />
    <defs>
      <filter id="filter0_n_1327_6" x="1.8374" y="8.32556" width="11" height="10" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.918792724609375 3.918792724609375" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1327_6">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1327_6" x="16.8374" y="8.32556" width="5" height="10" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.918792724609375 3.918792724609375" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1327_6">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1327_6" x1="1.8374" y1="8.32556" x2="9.1668" y2="20.5299" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <linearGradient id="paint1_linear_1327_6" x1="16.8374" y1="8.32556" x2="24.8284" y2="14.3737" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
    </defs>
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconKnowledgeBook: React.FC<IPaSystemIconProps> = ({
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
    <path d="M14.3409 7.90574L14.2953 7.34147C14.266 6.97868 14.3739 6.6181 14.5976 6.33102L14.634 6.2843C14.8626 5.99101 14.9568 5.61486 14.8935 5.24844C14.8346 4.9081 14.9116 4.55825 15.1078 4.27403L15.4448 3.78589" stroke="#2B2D28" strokeWidth="0.804" strokeLinecap="square" />
    <path d="M11.8629 7.90586L11.8173 7.3416C11.788 6.97881 11.8958 6.61822 12.1196 6.33114L12.156 6.28443C12.3846 5.99113 12.4788 5.61498 12.4154 5.24856C12.3566 4.90822 12.4336 4.55838 12.6298 4.27415L12.9668 3.78601" stroke="#2B2D28" strokeWidth="0.804" strokeLinecap="square" />
    <path d="M9.38536 7.90586L9.33974 7.3416C9.31041 6.97881 9.41829 6.61822 9.64203 6.33114L9.67844 6.28443C9.90704 5.99113 10.0013 5.61498 9.9379 5.24856C9.87905 4.90822 9.95601 4.55838 10.1522 4.27415L10.4893 3.78601" stroke="#2B2D28" strokeWidth="0.804" strokeLinecap="square" />
    <g filter="url(#filter0_n_1326_475)">
      <path d="M6.48281 8.69973L17.4236 8.69897L17.378 19.4376H6.48193L6.48281 8.69973Z" fill="url(#paint0_linear_1326_475)" />
    </g>
    <circle cx="17.4235" cy="14.1684" r="2.37568" fill="#2B2D28" />
    <path d="M4.74585 19.4376L18.9536 19.4376" stroke="#2B2D28" strokeWidth="0.804" strokeLinecap="square" />
    <defs>
      <filter id="filter0_n_1326_475" x="6.48193" y="8.69897" width="10.9419" height="10.7386" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.0287919044494629 4.0287919044494629" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_475">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_475" x1="6.48193" y1="8.69897" x2="14.622" y2="21.254" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
    </defs>
  </svg>
);

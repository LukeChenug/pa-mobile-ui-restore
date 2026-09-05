import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconMeeting: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_51)">
      <rect x="22" y="2.83334" width="15" height="20" rx="0.75" transform="rotate(90 22 2.83334)" fill="url(#paint0_linear_1326_51)" />
    </g>
    <path d="M6.32287 9.34956L6.18428 9.66842C6.16262 9.72034 6.12608 9.76469 6.07927 9.79589C6.03245 9.82709 5.97745 9.84373 5.92119 9.84373C5.86493 9.84373 5.80993 9.82709 5.76312 9.79589C5.7163 9.76469 5.67976 9.72034 5.65811 9.66842L5.51952 9.34956C5.27586 8.78548 4.82962 8.33322 4.26887 8.082L3.84128 7.89103C3.78941 7.86716 3.74546 7.82893 3.71466 7.78085C3.68385 7.73277 3.66748 7.67687 3.66748 7.61977C3.66748 7.56267 3.68385 7.50677 3.71466 7.45869C3.74546 7.41061 3.78941 7.37238 3.84128 7.34851L4.24521 7.1688C4.82006 6.91044 5.27393 6.44144 5.51332 5.85844L5.65642 5.51423C5.67735 5.46091 5.71386 5.41513 5.76119 5.38287C5.80852 5.3506 5.86447 5.33334 5.92176 5.33334C5.97904 5.33334 6.03499 5.3506 6.08232 5.38287C6.12965 5.41513 6.16616 5.46091 6.1871 5.51423L6.32963 5.85787C6.56877 6.44099 7.02243 6.91019 7.59718 7.1688L8.00167 7.34908C8.05338 7.37301 8.09717 7.41124 8.12786 7.45926C8.15855 7.50727 8.17486 7.56307 8.17486 7.62005C8.17486 7.67704 8.15855 7.73283 8.12786 7.78085C8.09717 7.82886 8.05338 7.8671 8.00167 7.89103L7.57352 8.08144C7.01287 8.3329 6.56684 8.78537 6.32343 9.34956" fill="#2B2D28" />
    <path d="M2.83252 17.8333H6.58252L6.01071 20.9578C5.99707 21.0323 6.0819 21.0849 6.14258 21.0395L10.4315 17.8333H21.1659" stroke="#2B2D28" strokeWidth="1.25" />
    <path d="M8.66748 9.50082H19.9175" stroke="#2B2D28" strokeWidth="1.25" />
    <path d="M3.66748 12.8333H14.9175" stroke="#2B2D28" strokeWidth="1.25" />
    <defs>
      <filter id="filter0_n_1326_51" x="2" y="2.83334" width="20" height="15" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4 4" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_51">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_51" x1="22.5357" y1="22.8333" x2="38.0698" y2="22.1856" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

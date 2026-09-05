import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFlightTicket: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_434)">
      <path d="M16.8569 6.39923C17.1882 6.39923 17.4574 6.66758 17.4575 6.99884V16.9988C17.4575 17.3302 17.1883 17.5994 16.8569 17.5994H2.59033C2.25909 17.5993 1.99072 17.3301 1.99072 16.9988V14.6928C1.99072 14.375 2.24312 14.1205 2.54595 14.0241C3.46066 13.7331 4.12332 12.8783 4.12354 11.867C4.12354 10.8555 3.46081 9.99945 2.54594 9.70801C2.24314 9.61155 1.99072 9.35706 1.99072 9.03926V6.99884C1.99085 6.66767 2.25917 6.39938 2.59033 6.39923H16.8569Z" fill="url(#paint0_linear_1326_434)" />
    </g>
    <path d="M14.2578 10.4L5.73385 10.2667" stroke="#2B2D28" strokeWidth="0.99999" />
    <path d="M10.7314 12.9758L5.73484 12.9758" stroke="#2B2D28" strokeWidth="0.99999" />
    <g filter="url(#filter1_n_1326_434)">
      <path d="M21.3911 6.39844C21.7222 6.39865 21.9905 6.66699 21.9907 6.99805V9.13444C21.9907 9.42509 21.7779 9.6661 21.5101 9.77919C20.6964 10.1228 20.1255 10.9272 20.1255 11.8662C20.1256 12.805 20.6965 13.6088 21.5101 13.9523C21.7779 14.0653 21.9907 14.3063 21.9907 14.597V16.998C21.9907 17.3293 21.7223 17.5984 21.3911 17.5986H18.5903C18.2591 17.5984 17.9907 17.3293 17.9907 16.998V6.99805C17.9909 6.66698 18.2593 6.39864 18.5903 6.39844H21.3911Z" fill="url(#paint1_linear_1326_434)" />
    </g>
    <path d="M17.9922 16.2672L17.9922 7.73382" stroke="#2B2D28" strokeWidth="0.99999" />
    <defs>
      <filter id="filter0_n_1326_434" x="1.99072" y="6.39923" width="15.4668" height="11.2002" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_434">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_434" x="17.9907" y="6.39844" width="4" height="11.2002" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_434">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_434" x1="2.54311" y1="17.5994" x2="18.4944" y2="16.3747" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_434" x1="18.1336" y1="17.5986" x2="22.2816" y2="17.5163" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

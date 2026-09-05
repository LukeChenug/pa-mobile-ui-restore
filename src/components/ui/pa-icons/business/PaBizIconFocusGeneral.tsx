import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusGeneral: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_195)">
      <path d="M2.00049 6.73741C2.00049 6.25417 2.39223 5.86243 2.87548 5.86243H21.1254C21.6086 5.86243 22.0004 6.25417 22.0004 6.73742V12.8624V16.0076C22.0004 16.2351 21.9118 16.4537 21.7533 16.617L20.2766 18.1386L18.9098 19.5877C18.7445 19.763 18.5142 19.8624 18.2733 19.8624H12.0004H2.87548C2.39223 19.8624 2.00049 19.4706 2.00049 18.9874V6.73741Z" fill="url(#paint0_linear_1326_195)" />
    </g>
    <rect x="4" y="16.4349" width="1.68175" height="1.66953" fill="#2B2D28" />
    <path d="M8.58443 4.13647L8.58443 6.96602L7.41699 6.96602L7.41699 4.13647L8.58443 4.13647Z" fill="#2B2D28" />
    <path d="M16.5835 4.13647L16.5835 6.96602L15.416 6.96602L15.416 4.13647L16.5835 4.13647Z" fill="#2B2D28" />
    <path d="M22.0005 9.71529L2.00113 9.71529L2.00113 8.54785L22.0005 8.54785L22.0005 9.71529Z" fill="#2B2D28" />
    <path d="M15.9995 13.4459L4.00013 13.4459L4.00013 12.2784L15.9995 12.2784L15.9995 13.4459Z" fill="#2B2D28" />
    <path d="M22.0004 15.1849V16.3524H18.6377V19.8631H17.4702V15.1849H22.0004Z" fill="#2B2D28" />
    <defs>
      <filter id="filter0_n_1326_195" x="2.00049" y="5.86243" width="20" height="13.9999" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.241337776184082 3.241337776184082" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.1)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_195">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_195" x1="2.71477" y1="19.8624" x2="23.3327" y2="18.2248" gradientUnits="userSpaceOnUse">
        <stop stop-color="#AAAAAA" />
        <stop offset="1" stop-color="#838383" />
      </linearGradient>
    </defs>
  </svg>
);

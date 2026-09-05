import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconHashtag: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_467)">
      <path d="M21.4909 8.69972C21.7906 8.69971 22.0066 8.98712 21.9232 9.27495L18.7691 20.1607C18.7148 20.3481 18.5459 20.4792 18.3509 20.4853L9.95364 20.7466C9.64976 20.7561 9.42415 20.4677 9.50644 20.175L12.6405 9.02809C12.6951 8.834 12.8721 8.6999 13.0737 8.69989L21.4909 8.69972Z" fill="url(#paint0_linear_1326_467)" />
    </g>
    <path d="M22.667 7.20996L3.54568 7.20996" stroke="#2B2D28" strokeWidth="2.22175" />
    <path d="M5.77148 21.2351L10.7204 2.76534" stroke="#2B2D28" strokeWidth="2.22175" />
    <path d="M14.9728 20.7664L19.7959 2.76636" stroke="#2B2D28" strokeWidth="2.22175" />
    <path d="M12.4365 16.0964H1.32779" stroke="#2B2D28" strokeWidth="2.22175" />
    <path d="M21.3223 16.0964H16.8788" stroke="#2B2D28" strokeWidth="2.22175" />
    <defs>
      <filter id="filter0_n_1326_467" x="9.48926" y="8.69971" width="12.4521" height="12.0471" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="1.9454989433288574 1.9454989433288574" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_467">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_467" x1="11.5" y1="9" x2="11.7064" y2="22.6031" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

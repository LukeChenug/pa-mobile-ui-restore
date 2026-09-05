import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconListCircle: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_504)">
      <path d="M4 2.75066C4 2.33646 4.33577 2.00069 4.74997 2.00069H10.8747L13.0638 2.00009C13.2628 2.00003 13.4537 2.07907 13.5944 2.21979L17.5298 6.15586C17.6705 6.2965 17.7495 6.48725 17.7495 6.68613V10.7503V18.75C17.7495 19.1642 17.4137 19.5 16.9995 19.5H4.74997C4.33577 19.5 4 19.1642 4 18.75V2.75066Z" fill="url(#paint0_linear_1326_504)" />
    </g>
    <path d="M8.49708 14.0857C8.49708 15.3989 9.56171 16.4635 10.8749 16.4635C12.188 16.4635 13.2527 15.3988 13.2527 14.0857H13.781C13.781 15.6907 12.4798 16.9918 10.8749 16.9918C9.26989 16.9918 7.96875 15.6907 7.96875 14.0857H8.49708Z" fill="#2B2D28" stroke="#2B2D28" strokeWidth="0.257257" />
    <rect x="9.38135" y="10.4178" width="2.98642" height="4.978" rx="1.49321" fill="#2B2D28" />
    <path d="M17.7495 7.00151L13.9997 7.00151C13.3093 7.00151 12.7497 6.44189 12.7497 5.75156L12.7497 2.00171" stroke="#2B2D28" strokeWidth="1.24995" />
    <path d="M20.249 8.25055V20.7501C20.249 21.4404 19.6894 22 18.999 22H6.49951" stroke="#2B2D28" strokeWidth="1.24995" />
    <defs>
      <filter id="filter0_n_1326_504" x="4" y="2.00006" width="13.7495" height="17.4999" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="1.6000620126724243 1.6000620126724243" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.05)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_504">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_504" x1="4.49105" y1="19.5" x2="18.7276" y2="18.8781" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

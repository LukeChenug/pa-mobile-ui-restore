import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusTennis: React.FC<IPaSystemIconProps> = ({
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
    <g clipPath="url(#clip0_1326_218)">
      <g filter="url(#filter0_n_1326_218)">
        <circle cx="12" cy="11.9997" r="9.76512" fill="#858585" />
        <circle cx="12" cy="11.9997" r="9.76512" fill="url(#paint0_linear_1326_218)" />
      </g>
      <path d="M4.3133 12.2875H4.31907C9.19678 12.5348 13.0772 16.5676 13.0814 21.5056V21.7076L12.8795 21.7263C12.6021 21.7522 12.3207 21.7695 12.0357 21.771L11.8107 21.7725L11.8121 21.5475C11.8122 21.5373 11.8134 21.5263 11.8136 21.5215C11.8138 21.5158 11.8136 21.5129 11.8136 21.5129C11.8131 17.1127 8.24471 13.5455 3.84453 13.5453C3.41817 13.5453 2.99888 13.5811 2.58968 13.6462L2.369 13.6809L2.33583 13.4602C2.29425 13.1836 2.26564 12.9033 2.24784 12.6207L2.23486 12.4188L2.43535 12.3871C2.89349 12.3163 3.3629 12.2762 3.84165 12.276H3.84742L4.3133 12.2875Z" fill="#2B2D28" />
      <path d="M12.1667 2.45352C12.1666 2.46379 12.1655 2.47464 12.1653 2.47949C12.165 2.48544 12.1653 2.48814 12.1653 2.48814C12.1656 6.88842 15.734 10.4555 20.1343 10.4557C20.5604 10.4557 20.9802 10.4198 21.3891 10.3548L21.6098 10.3201L21.643 10.5408C21.6846 10.8175 21.7132 11.0976 21.731 11.3803L21.744 11.5822L21.5435 11.6139C21.0856 11.6846 20.6157 11.7248 20.1372 11.725H20.1314L19.6655 11.7135H19.6598C14.7819 11.4662 10.9 7.43355 10.896 2.49535V2.29342L11.0994 2.27467C11.3765 2.24885 11.6584 2.23149 11.9431 2.22996L12.1682 2.22852L12.1667 2.45352Z" fill="#2B2D28" />
    </g>
    <defs>
      <filter id="filter0_n_1326_218" x="2.23486" y="2.23462" width="19.5303" height="19.5303" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="2.5380277633666992 2.5380277633666992" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_218">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_218" x1="2.23486" y1="2.23462" x2="17.1506" y2="24.8133" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <clipPath id="clip0_1326_218">
        <rect width="20" height="20" fill="white" transform="translate(2 2)" />
      </clipPath>
    </defs>
  </svg>
);

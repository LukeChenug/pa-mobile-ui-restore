import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconKnowledge: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_77)">
      <path d="M10.8421 4C11.1909 4 11.4736 4.28277 11.4736 4.63158L11.4736 18.1053C11.4736 18.4541 11.1909 18.7368 10.8421 18.7368L2.63153 18.7368C2.28272 18.7368 1.99995 18.4541 1.99995 18.1053L1.99995 4.63158C1.99995 4.28277 2.28272 4 2.63153 4L10.8421 4Z" fill="url(#paint0_linear_1326_77)" />
    </g>
    <g filter="url(#filter1_n_1326_77)">
      <path d="M21.3684 4C21.7172 4 22 4.28277 22 4.63158L22 18.1053C22 18.4541 21.7172 18.7368 21.3684 18.7368L12.1053 18.7368C11.7565 18.7368 11.4737 18.4541 11.4737 18.1053L11.4737 4.63158C11.4737 4.28277 11.7565 4 12.1053 4L21.3684 4Z" fill="url(#paint1_linear_1326_77)" />
    </g>
    <path d="M3.05273 8.21054H9.36852" stroke="#2B2D28" strokeWidth="1.05263" />
    <path d="M12.5264 4L20.9474 4" stroke="#2B2D28" strokeWidth="1.05263" />
    <path d="M3.05273 11.3684H8.31589" stroke="#2B2D28" strokeWidth="1.05263" />
    <path d="M13.5791 12.4211H17.7896" stroke="#2B2D28" strokeWidth="1.05263" />
    <path d="M13.5791 15.5789H19.8949" stroke="#2B2D28" strokeWidth="1.05263" />
    <path d="M3.5791 18.7368H10.4219C11.0028 18.7368 11.4738 19.2078 11.4737 19.7888L11.4737 19.535" stroke="#2B2D28" strokeWidth="1.05263" />
    <path d="M19.8945 18.7368H12.5262C11.9448 18.7368 11.4735 19.2082 11.4736 19.7896L11.4736 20.3158L11.4736 19.5355" stroke="#2B2D28" strokeWidth="1.05263" />
    <path d="M4.63135 4H10.4208C11.0022 4 11.4735 4.47128 11.4735 5.05263V19.2632" stroke="#2B2D28" strokeWidth="1.05263" />
    <defs>
      <filter id="filter0_n_1326_77" x="2" y="4" width="9.47363" height="14.7368" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.7499995231628418 4.7499995231628418" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_77">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_77" x="11.4736" y="4" width="10.5264" height="14.7368" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.7499995231628418 4.7499995231628418" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_77">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_77" x1="1.99995" y1="4.52632" x2="3.31234" y2="19.7009" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_77" x1="11.4737" y1="4.52632" x2="12.6565" y2="19.7223" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

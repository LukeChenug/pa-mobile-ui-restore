import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconTodo: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_68)">
      <rect x="22" y="3" width="4.70588" height="18.8235" rx="0.705882" transform="rotate(90 22 3)" fill="url(#paint0_linear_1326_68)" />
    </g>
    <g filter="url(#filter1_n_1326_68)">
      <rect x="22" y="10.0588" width="4.70588" height="18.8235" rx="0.705882" transform="rotate(90 22 10.0588)" fill="url(#paint1_linear_1326_68)" />
    </g>
    <path d="M12.5879 6.5294L12.5879 11.2353" stroke="#2B2D28" strokeWidth="1.17647" />
    <g filter="url(#filter2_n_1326_68)">
      <rect x="22" y="17.1176" width="4.70588" height="9.41176" rx="0.705882" transform="rotate(90 22 17.1176)" fill="url(#paint2_linear_1326_68)" />
    </g>
    <path d="M6.85157 20.9212L6.59837 21.5034C6.5588 21.5982 6.49204 21.6792 6.4065 21.7362C6.32097 21.7931 6.22048 21.8235 6.11769 21.8235C6.0149 21.8235 5.91441 21.7931 5.82888 21.7362C5.74334 21.6792 5.67658 21.5982 5.63701 21.5034L5.38381 20.9212C4.93862 19.8913 4.12332 19.0655 3.09878 18.6069L2.31755 18.2582C2.22277 18.2146 2.14248 18.1448 2.0862 18.057C2.02991 17.9692 2 17.8672 2 17.7629C2 17.6586 2.02991 17.5566 2.0862 17.4688C2.14248 17.381 2.22277 17.3112 2.31755 17.2676L3.05555 16.9395C4.10584 16.4678 4.93509 15.6115 5.37248 14.547L5.63392 13.9185C5.67217 13.8211 5.73888 13.7376 5.82536 13.6786C5.91183 13.6197 6.01406 13.5882 6.11872 13.5882C6.22338 13.5882 6.32561 13.6197 6.41208 13.6786C6.49856 13.7376 6.56527 13.8211 6.60352 13.9185L6.86393 14.5459C7.30085 15.6106 8.12974 16.4673 9.17983 16.9395L9.91886 17.2687C10.0134 17.3123 10.0934 17.3822 10.1494 17.4698C10.2055 17.5575 10.2353 17.6594 10.2353 17.7634C10.2353 17.8675 10.2055 17.9693 10.1494 18.057C10.0934 18.1447 10.0134 18.2145 9.91886 18.2582L9.1366 18.6058C8.11227 19.065 7.29733 19.8911 6.8526 20.9212" fill="#2B2D28" />
    <defs>
      <filter id="filter0_n_1326_68" x="3.17627" y="3" width="18.8237" height="4.70589" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.2499995231628418 4.2499995231628418" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_68">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_68" x="3.17627" y="10.0588" width="18.8237" height="4.70589" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.2499995231628418 4.2499995231628418" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_68">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter2_n_1326_68" x="12.5884" y="17.1176" width="9.41162" height="4.70589" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.2499995231628418 4.2499995231628418" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_68">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_68" x1="22.1681" y1="21.8235" x2="27.049" y2="21.7557" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_68" x1="22.1681" y1="28.8824" x2="27.049" y2="28.8145" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint2_linear_1326_68" x1="22.1681" y1="26.5294" x2="27.0462" y2="26.3938" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

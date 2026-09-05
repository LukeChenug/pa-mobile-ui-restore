import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusSport: React.FC<IPaSystemIconProps> = ({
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
    <circle cx="11.9225" cy="3.81449" r="1.73209" fill="#2B2D28" />
    <g filter="url(#filter0_n_1326_206)">
      <path d="M11.6743 17.0793L11.7039 13.9911C11.7039 13.9911 11.438 14.0035 11.0304 13.9911C10.6228 13.9786 10.4813 13.6607 10.4813 13.6607L10.3967 16.6767L8.29817 18.5133C8.17515 18.621 8.16701 18.8096 8.2803 18.9274L8.71996 19.3848C8.8274 19.4966 9.00425 19.5026 9.11905 19.3984L11.6743 17.0793Z" fill="url(#paint0_linear_1326_206)" />
    </g>
    <g filter="url(#filter1_n_1326_206)">
      <path d="M11.4688 5.97647C11.6648 5.80273 11.9761 5.83818 12.1251 6.05092L14.9261 10.0521L17.5562 10.6515L17.2894 12.1372L13.8363 11.5648L13.6331 11.2375L13.3042 10.7058V13.704H13.3076L15.3384 16.8307L16.0913 20.4953C16.131 20.6744 16.014 20.8511 15.8286 20.8921L15.0695 21.059C14.8811 21.1003 14.6937 20.9862 14.6521 20.8045L13.9426 17.4353L11.7119 14.0395H11.0293C10.5486 14.0395 10.1589 13.6643 10.1588 13.2017V9.33387L9.50767 10.0268L8.49036 13.502L6.87259 13.136L7.84914 9.33387L8.09237 8.83184L11.4688 5.97647Z" fill="#858585" />
    </g>
    <path d="M18.0663 21.0584L18.0663 22L5.95703 22L5.95703 21.0583L18.0663 21.0584Z" fill="#2B2D28" />
    <defs>
      <filter id="filter0_n_1326_206" x="8.2002" y="13.6608" width="3.50391" height="5.81201" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="6.1563210487365723 6.1563210487365723" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_206">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_206" x="6.87256" y="5.86584" width="10.6836" height="15.2015" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.7915544509887695 4.7915544509887695" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_206">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_206" x1="9.08996" y1="14.4139" x2="11.7104" y2="14.5097" gradientUnits="userSpaceOnUse">
        <stop stop-color="#AAAAAA" />
        <stop offset="1" stop-color="#838383" />
      </linearGradient>
    </defs>
  </svg>
);

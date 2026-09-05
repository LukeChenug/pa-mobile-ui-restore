import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconTabFocusInactive: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1327_37)">
      <rect x="2.8335" y="12.5" width="5.83333" height="19.1667" rx="0.4125" transform="rotate(-90 2.8335 12.5)" fill="url(#paint0_linear_1327_37)" />
    </g>
    <g filter="url(#filter1_n_1327_37)">
      <rect x="9.5" y="20" width="5.83333" height="12.5" rx="0.4125" transform="rotate(-90 9.5 20)" fill="url(#paint1_linear_1327_37)" />
    </g>
    <path d="M17 10L17 5" stroke="#2B2D28" strokeWidth="1.25" />
    <path d="M6.90933 18.2536L6.65311 18.8427C6.61307 18.9386 6.54552 19.0205 6.45896 19.0782C6.37241 19.1358 6.27072 19.1666 6.16671 19.1666C6.0627 19.1666 5.96101 19.1358 5.87446 19.0782C5.7879 19.0205 5.72035 18.9386 5.68031 18.8427L5.42409 18.2536C4.9736 17.2114 4.14859 16.3758 3.11186 15.9116L2.32133 15.5588C2.22542 15.5147 2.14417 15.4441 2.08722 15.3552C2.03027 15.2664 2 15.1631 2 15.0576C2 14.9521 2.03027 14.8488 2.08722 14.76C2.14417 14.6712 2.22542 14.6005 2.32133 14.5565L3.06811 14.2244C4.13091 13.7471 4.97003 12.8806 5.41263 11.8034L5.67718 11.1674C5.71589 11.0689 5.78339 10.9844 5.87089 10.9247C5.9584 10.8651 6.06185 10.8333 6.16775 10.8333C6.27365 10.8333 6.3771 10.8651 6.46461 10.9247C6.55211 10.9844 6.61962 11.0689 6.65832 11.1674L6.92183 11.8024C7.36396 12.8797 8.20271 13.7466 9.26531 14.2244L10.0131 14.5575C10.1087 14.6017 10.1897 14.6723 10.2464 14.7611C10.3032 14.8498 10.3333 14.9529 10.3333 15.0581C10.3333 15.1634 10.3032 15.2665 10.2464 15.3552C10.1897 15.4439 10.1087 15.5146 10.0131 15.5588L9.22156 15.9106C8.18503 16.3752 7.3604 17.2112 6.91037 18.2536" fill="url(#paint2_linear_1327_37)" />
    <defs>
      <filter id="filter0_n_1327_37" x="2.8335" y="6.66663" width="19.1665" height="5.83337" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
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
        <feMerge result="effect1_noise_1327_37">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1327_37" x="9.5" y="14.1666" width="12.5" height="5.83337" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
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
        <feMerge result="effect1_noise_1327_37">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1327_37" x1="2.8335" y1="12.5" x2="14.9296" y2="18.0728" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <linearGradient id="paint1_linear_1327_37" x1="9.5" y1="20" x2="19.2821" y2="26.9102" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
      <linearGradient id="paint2_linear_1327_37" x1="6.16667" y1="10.8333" x2="7.28171" y2="21.472" gradientUnits="userSpaceOnUse">
        <stop />
        <stop offset="1" stop-color="#666666" />
      </linearGradient>
    </defs>
  </svg>
);

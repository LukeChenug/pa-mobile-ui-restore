import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconTabFocusActive: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1327_43)">
      <rect x="2.8335" y="12.5" width="5.83333" height="19.1667" rx="0.416667" transform="rotate(-90 2.8335 12.5)" fill="url(#paint0_linear_1327_43)" />
    </g>
    <g filter="url(#filter1_n_1327_43)">
      <rect x="9.5" y="20" width="5.83333" height="12.5" rx="0.416667" transform="rotate(-90 9.5 20)" fill="url(#paint1_linear_1327_43)" />
    </g>
    <path d="M17 10L17 5" stroke="#2B2D28" strokeWidth="1.25" />
    <path d="M6.90933 18.2537L6.65311 18.8428C6.61307 18.9387 6.54552 19.0207 6.45896 19.0783C6.37241 19.1359 6.27072 19.1667 6.16671 19.1667C6.0627 19.1667 5.96101 19.1359 5.87446 19.0783C5.7879 19.0207 5.72035 18.9387 5.68031 18.8428L5.42409 18.2537C4.9736 17.2115 4.14859 16.3759 3.11186 15.9118L2.32133 15.5589C2.22542 15.5148 2.14417 15.4442 2.08722 15.3554C2.03027 15.2665 2 15.1632 2 15.0577C2 14.9522 2.03027 14.849 2.08722 14.7601C2.14417 14.6713 2.22542 14.6007 2.32133 14.5566L3.06811 14.2245C4.13091 13.7472 4.97003 12.8807 5.41263 11.8035L5.67718 11.1676C5.71589 11.0691 5.78339 10.9845 5.87089 10.9249C5.9584 10.8653 6.06185 10.8334 6.16775 10.8334C6.27365 10.8334 6.3771 10.8653 6.46461 10.9249C6.55211 10.9845 6.61962 11.0691 6.65832 11.1676L6.92183 11.8025C7.36396 12.8798 8.20271 13.7467 9.26531 14.2245L10.0131 14.5576C10.1087 14.6018 10.1897 14.6725 10.2464 14.7612C10.3032 14.8499 10.3333 14.953 10.3333 15.0583C10.3333 15.1636 10.3032 15.2666 10.2464 15.3554C10.1897 15.4441 10.1087 15.5147 10.0131 15.5589L9.22156 15.9107C8.18503 16.3753 7.3604 17.2113 6.91037 18.2537" fill="url(#paint2_linear_1327_43)" />
    <defs>
      <filter id="filter0_n_1327_43" x="2.8335" y="6.66669" width="19.1665" height="5.83331" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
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
        <feMerge result="effect1_noise_1327_43">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1327_43" x="9.5" y="14.1667" width="12.5" height="5.83331" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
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
        <feMerge result="effect1_noise_1327_43">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1327_43" x1="3.04183" y1="31.6667" x2="9.09162" y2="31.5643" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1327_43" x1="9.70833" y1="32.5" x2="15.7558" y2="32.3431" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint2_linear_1327_43" x1="6.16667" y1="10.8334" x2="7.28171" y2="21.4721" gradientUnits="userSpaceOnUse">
        <stop />
        <stop offset="1" stop-color="#666666" />
      </linearGradient>
    </defs>
  </svg>
);

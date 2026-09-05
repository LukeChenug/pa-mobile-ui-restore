import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusRunning: React.FC<IPaSystemIconProps> = ({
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
    <g clipPath="url(#clip0_1326_316)">
      <g filter="url(#filter0_n_1326_316)">
        <path d="M3.62021 20.282L2.5252 19.216C2.33024 19.0263 2.32284 18.7154 2.50853 18.5166L8.46949 12.1333L8.72304 12.7788C8.94434 13.3422 9.33886 13.8207 9.8497 14.1454L10.3756 14.4796L4.31477 20.2848C4.12028 20.4711 3.81318 20.4699 3.62021 20.282Z" fill="url(#paint0_linear_1326_316)" />
      </g>
      <g filter="url(#filter1_n_1326_316)">
        <path d="M10.0529 4.14286C10.1142 4.13967 10.5044 4.33648 11.9411 5.08874C12.2869 5.26842 12.782 5.52958 13.043 5.66521C14.1178 6.22462 14.3621 6.35348 15.0537 6.71625L15.7757 7.09591L16.7962 9.13691C17.3556 10.2557 17.8202 11.1814 17.827 11.1882C17.841 11.2015 18.1403 11.0723 19.7833 10.3304C20.4669 10.0225 20.5183 9.99243 21.0545 9.7675C21.2911 10.2407 21.2614 10.1777 21.4817 10.6761C21.7048 11.173 21.4817 10.6761 21.8987 11.6017C21.475 11.8188 21.7123 11.7136 21.475 11.8188C21.2377 11.9272 20.9699 12.0493 20.8749 12.09C20.7325 12.1544 20.0035 12.4833 19.4848 12.7173C18.0346 13.3712 17.5476 13.5823 16.8878 13.87C16.4968 13.1329 16.4978 13.1444 16.0537 12.2595C15.6096 11.3748 15.2334 10.6493 15.2197 10.649C15.1892 10.649 13.2296 12.4799 13.2296 12.5104C13.2302 12.5315 13.543 12.9293 14.9891 14.748C15.2603 15.0938 15.535 15.4431 15.5994 15.5279L15.7181 15.6804L13.2601 18.1113L10.8054 20.5455L9.34767 19.0877L12.9278 15.5481L12.6295 15.3651C12.4668 15.2634 12.0498 15.0057 11.704 14.7921C11.3581 14.5785 11.0258 14.3716 10.9647 14.3343C10.9647 14.3343 10.5942 14.0794 10.3536 13.883C10.1131 13.6866 9.63584 13.2676 9.47018 13.0781C9.30453 12.8886 9.26955 12.7956 9.21109 12.6574C9.15262 12.5192 9.11028 12.2866 9.11028 12.2866C9.02552 11.9374 9.03227 11.3983 9.12381 11.0525C9.1984 10.7575 9.26931 10.5114 9.5375 10.1709C9.64316 10.0246 11.9345 7.78747 12.1718 7.6078C12.1989 7.58408 12.2193 7.56037 12.2091 7.5502C12.1581 7.50606 10.0901 6.44503 10.0562 6.44503C10.0286 6.44525 9.19809 6.84849 8.21175 7.34335C7.22646 7.83769 7.22816 7.84152 6.38785 8.24188C6.1117 7.70602 5.72875 6.93422 5.48584 6.41777C6.041 6.13296 6.52348 5.89901 7.75419 5.27857C8.98485 4.65815 10.019 4.14625 10.0529 4.14286Z" fill="#858585" />
      </g>
      <circle cx="17.7762" cy="5.23863" r="2.12095" fill="#2B2D28" />
      <path d="M8.13034 9.17993L8.13034 9.99687L4.55566 9.99687L4.55566 9.17993L8.13034 9.17993Z" fill="#2B2D28" />
      <path d="M7.54727 10.7601V11.5771H2.32959V10.7601H7.54727Z" fill="#2B2D28" />
      <path d="M6.94645 12.3059L6.94645 13.1228L3.46533 13.1228L3.46533 12.3059L6.94645 12.3059Z" fill="#2B2D28" />
    </g>
    <defs>
      <filter id="filter0_n_1326_316" x="2.37402" y="12.1333" width="8.00146" height="8.29041" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.5126543045043945 4.5126543045043945" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_316">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_316" x="5.48584" y="4.14282" width="16.4131" height="16.4027" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.2687211036682129 4.2687211036682129" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_316">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_316" x1="4.65519" y1="13.2569" x2="10.3866" y2="13.8271" gradientUnits="userSpaceOnUse">
        <stop stop-color="#AAAAAA" />
        <stop offset="1" stop-color="#838383" />
      </linearGradient>
      <clipPath id="clip0_1326_316">
        <rect width="20" height="20" fill="white" transform="translate(2 2)" />
      </clipPath>
    </defs>
  </svg>
);

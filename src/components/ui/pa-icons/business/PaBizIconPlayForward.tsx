import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconPlayForward: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_179)">
      <rect x="12.1934" y="2" width="8.62532" height="10.1936" rx="1.17618" transform="rotate(90 12.1934 2)" fill="url(#paint0_linear_1326_179)" />
    </g>
    <g filter="url(#filter1_n_1326_179)">
      <rect x="22" y="5.16718" width="13.33" height="18.0348" rx="1.17618" transform="rotate(90 22 5.16718)" fill="url(#paint1_linear_1326_179)" />
    </g>
    <path d="M14.5483 7.69065C14.823 7.69066 15.0458 7.91335 15.0458 8.18812C15.0458 8.46288 14.823 8.68557 14.5483 8.68558H13.819L12.9717 9.95689C12.9536 9.98404 12.9326 10.0092 12.9095 10.0323L12.0176 10.9236L13.4076 12.3136C13.6019 12.5079 13.6019 12.8234 13.4076 13.0177C13.2133 13.212 12.8978 13.212 12.7035 13.0177L11.3135 11.6277L9.92409 13.0177C9.72982 13.2119 9.41487 13.2119 9.2206 13.0177C9.02633 12.8234 9.02639 12.5085 9.2206 12.3142L10.61 10.9236L9.7187 10.0323C9.5244 9.83797 9.5244 9.52307 9.7187 9.32878C9.91299 9.13448 10.2279 9.13448 10.4222 9.32878L11.3135 10.2201L12.1709 9.36269L12.6225 8.68558H8.57803C8.30326 8.68558 8.08057 8.46289 8.08057 8.18812C8.08057 7.91334 8.30326 7.69065 8.57803 7.69065H14.5483Z" fill="#2B2D28" />
    <path d="M11.5628 6.19824C11.8376 6.19824 12.0603 6.42094 12.0603 6.69571C12.0603 6.97048 11.8376 7.19318 11.5628 7.19318H11.0654C10.7906 7.19318 10.5679 6.97048 10.5679 6.69571C10.5679 6.42094 10.7906 6.19824 11.0654 6.19824H11.5628Z" fill="#2B2D28" />
    <path d="M20.627 18.4967H17.0984L17.6365 21.4366C17.6493 21.5067 17.5695 21.5562 17.5124 21.5135L13.4767 18.4967H9.25722" stroke="#2B2D28" strokeWidth="1.17618" />
    <path d="M4.79586 2.63025C5.03766 2.63025 5.23368 2.82627 5.23368 3.06807C5.23368 3.30987 5.03766 3.50589 4.79586 3.50589H4.40305C3.9443 3.50589 3.57241 3.87777 3.57241 4.33652V4.72934C3.57241 4.97114 3.3764 5.16715 3.1346 5.16715C2.8928 5.16715 2.69678 4.97114 2.69678 4.72934V3.8987C2.69678 3.19815 3.26468 2.63025 3.96523 2.63025H4.79586Z" fill="#242424" />
    <defs>
      <filter id="filter0_n_1326_179" x="2" y="2" width="10.1934" height="8.62531" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="1.7004381418228149 1.7004381418228149" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.05)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_179">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_179" x="3.96533" y="5.16718" width="18.0347" height="13.33" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="1.7004381418228149 1.7004381418228149" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.05)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_179">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_179" x1="12.5014" y1="12.1936" x2="21.4296" y2="11.7735" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_179" x1="22.4761" y1="23.2019" x2="36.2814" y2="22.6346" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

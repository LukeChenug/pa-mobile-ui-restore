import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconFocusMeeting: React.FC<IPaSystemIconProps> = ({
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
    <path d="M11.5127 8.2499V3.63197C11.5127 3.36272 11.7309 3.14453 12.0001 3.14453C12.2694 3.14453 12.4876 3.36272 12.4876 3.63197V8.2499C12.4876 8.51914 12.2694 8.73733 12.0001 8.73733C11.7309 8.73733 11.5127 8.51914 11.5127 8.2499Z" fill="#2B2D28" />
    <g filter="url(#filter0_n_1326_366)">
      <path d="M2.76416 6.96078C2.76416 6.55892 3.08993 6.23315 3.49179 6.23315H20.5085C20.9104 6.23315 21.2362 6.55892 21.2362 6.96078V18.0088H2.76416V6.96078Z" fill="url(#paint0_linear_1326_366)" />
    </g>
    <path d="M8.87565 11.4604L8.75974 11.7269C8.74163 11.7703 8.71107 11.8074 8.67191 11.8334C8.63276 11.8595 8.58676 11.8734 8.5397 11.8734C8.49265 11.8734 8.44665 11.8595 8.4075 11.8334C8.36834 11.8074 8.33778 11.7703 8.31967 11.7269L8.20376 11.4604C7.99997 10.9889 7.62676 10.6109 7.15776 10.401L6.80015 10.2414C6.75676 10.2214 6.72001 10.1895 6.69424 10.1493C6.66848 10.1091 6.65479 10.0624 6.65479 10.0146C6.65479 9.96692 6.66848 9.92019 6.69424 9.88001C6.72001 9.83983 6.75676 9.80787 6.80015 9.78792L7.13797 9.63772C7.61876 9.42178 7.99836 9.02979 8.19858 8.54251L8.31825 8.25482C8.33576 8.21026 8.3663 8.172 8.40588 8.14503C8.44547 8.11806 8.49227 8.10364 8.54017 8.10364C8.58808 8.10364 8.63488 8.11806 8.67446 8.14503C8.71405 8.172 8.74459 8.21026 8.7621 8.25482L8.8813 8.54204C9.08131 9.02941 9.46074 9.42157 9.94143 9.63772L10.2797 9.78839C10.323 9.8084 10.3596 9.84035 10.3853 9.88048C10.4109 9.92061 10.4246 9.96725 10.4246 10.0149C10.4246 10.0625 10.4109 10.1091 10.3853 10.1493C10.3596 10.1894 10.323 10.2214 10.2797 10.2414L9.92164 10.4005C9.45274 10.6107 9.0797 10.9889 8.87612 11.4604" fill="#2B2D28" />
    <path d="M11.9998 10.4583H18.2469C18.5162 10.4583 18.7344 10.6764 18.7344 10.9457C18.7344 11.2149 18.5162 11.4331 18.2469 11.4331H11.9998C11.7308 11.4329 11.5124 11.2148 11.5124 10.9457C11.5124 10.6766 11.7308 10.4585 11.9998 10.4583Z" fill="#2B2D28" />
    <path d="M5.75385 13.2341H18.2469C18.5162 13.2341 18.7344 13.4523 18.7344 13.7216C18.7344 13.9908 18.5162 14.209 18.2469 14.209H5.75385C5.48461 14.209 5.26642 13.9908 5.26642 13.7216C5.26642 13.4523 5.48461 13.2341 5.75385 13.2341Z" fill="#2B2D28" />
    <path d="M21.4244 17.998C21.6937 17.998 21.9119 18.2162 21.9119 18.4855C21.9117 18.7546 21.6936 18.9729 21.4244 18.9729H17.6677L17.9918 20.3082C18.0551 20.5697 17.8898 20.8087 17.6229 20.8428C17.3559 20.8768 17.0878 20.6931 17.0242 20.4316L16.6698 18.9729H7.32993L6.97554 20.4316C6.91194 20.6931 6.64382 20.8768 6.37683 20.8428C6.10991 20.8087 5.9446 20.5697 6.00793 20.3082L6.33208 18.9729H2.57533C2.30623 18.9729 2.08805 18.7546 2.08789 18.4855C2.08789 18.2163 2.30613 17.9981 2.57533 17.998H21.4244Z" fill="#2B2D28" />
    <defs>
      <filter id="filter0_n_1326_366" x="2.76416" y="6.23315" width="18.4722" height="11.7756" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.8977904319763184 3.8977904319763184" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_366">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_366" x1="2.76416" y1="6.23315" x2="9.7588" y2="22.8423" gradientUnits="userSpaceOnUse">
        <stop stop-color="#E0E0E0" />
        <stop offset="1" stop-color="#555555" />
      </linearGradient>
    </defs>
  </svg>
);

import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconCoreTopic: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1326_60)">
      <rect x="2" y="6.35289" width="17.6466" height="13.8398" rx="0.614584" fill="url(#paint0_linear_1326_60)" />
    </g>
    <path d="M11.3476 9.23773L11.1668 9.65357C11.1385 9.72128 11.0908 9.77913 11.0298 9.81981C10.9687 9.8605 10.8969 9.88221 10.8235 9.88221C10.75 9.88221 10.6783 9.8605 10.6172 9.81981C10.5561 9.77913 10.5084 9.72128 10.4801 9.65357L10.2993 9.23773C9.98129 8.50209 9.39894 7.91227 8.66715 7.58466L8.10914 7.33559C8.04144 7.30447 7.98409 7.25461 7.94389 7.19191C7.90369 7.12921 7.88232 7.0563 7.88232 6.98184C7.88232 6.90737 7.90369 6.83446 7.94389 6.77176C7.98409 6.70906 8.04144 6.6592 8.10914 6.62808L8.63627 6.39371C9.38646 6.05676 9.97877 5.44513 10.2912 4.6848L10.4779 4.2359C10.5052 4.16636 10.5529 4.10666 10.6147 4.06458C10.6764 4.02251 10.7494 4 10.8242 4C10.8989 4 10.972 4.02251 11.0337 4.06458C11.0955 4.10666 11.1432 4.16636 11.1705 4.2359L11.3565 4.68406C11.6686 5.44453 12.2606 6.05643 13.0106 6.39371L13.5385 6.62881C13.606 6.66002 13.6632 6.70988 13.7032 6.7725C13.7433 6.83512 13.7645 6.90789 13.7645 6.9822C13.7645 7.05652 13.7433 7.12929 13.7032 7.19191C13.6632 7.25453 13.606 7.30438 13.5385 7.33559L12.9798 7.58392C12.2481 7.91187 11.666 8.50195 11.3484 9.23773" fill="#2B2D28" />
    <path d="M3.17676 12.2351H17.2941" stroke="#2B2D28" strokeWidth="1.02431" />
    <path d="M3.17676 15.7644H11.4118" stroke="#2B2D28" strokeWidth="1.02431" />
    <path d="M16.1177 16.8817L20.5638 12.4872" stroke="#2B2D28" strokeWidth="1.02431" />
    <path d="M22 11.0586L20.8236 12.2351" stroke="#2B2D28" strokeWidth="1.02431" />
    <defs>
      <filter id="filter0_n_1326_60" x="2" y="6.35289" width="17.6465" height="13.8398" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.8813481330871582 4.8813481330871582" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_60">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_60" x1="2.63024" y1="20.1927" x2="20.8454" y2="18.9014" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

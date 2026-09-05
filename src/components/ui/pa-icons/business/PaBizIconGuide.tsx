import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconGuide: React.FC<IPaSystemIconProps> = ({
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
    <path d="M17.9236 18.7613C16.8212 19.7271 15.4994 20.4087 14.0733 20.7467C12.6472 21.0847 11.1601 21.0689 9.74152 20.7007" stroke="#2B2D28" strokeWidth="1.0101" />
    <path d="M9.0323 3.51472C10.6219 2.95875 12.3358 2.8605 13.9785 3.23115C15.6213 3.6018 17.1268 4.42645 18.3237 5.61113C19.5206 6.79581 20.3607 8.29288 20.7481 9.93174C21.1356 11.5706 21.0549 13.2854 20.5152 14.8806" stroke="#2B2D28" strokeWidth="1.0101" />
    <g filter="url(#filter0_n_1326_108)">
      <path d="M12.0012 3.92245C16.4641 3.92245 20.082 7.54035 20.082 12.0032C20.082 16.4661 16.4641 20.084 12.0012 20.084C7.53835 20.084 3.92046 16.4661 3.92046 12.0032C3.92046 7.54035 7.53835 3.92245 12.0012 3.92245Z" fill="url(#paint0_linear_1326_108)" />
    </g>
    <path d="M16.0415 7.96185L14.4251 14.4243L7.96269 16.0407L9.57907 9.57823L16.0415 7.96185Z" fill="#232323" />
    <g filter="url(#filter1_n_1326_108)">
      <rect x="13.9995" y="12.0003" width="2.8239" height="2.8239" rx="1.41195" transform="rotate(135 13.9995 12.0003)" fill="url(#paint1_linear_1326_108)" />
    </g>
    <defs>
      <filter id="filter0_n_1326_108" x="3.92041" y="3.92245" width="16.1616" height="16.1616" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="4.9500126838684082 4.9500126838684082" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_108">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1326_108" x="10.5908" y="10.5883" width="2.82373" height="2.82391" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="2.9700067043304443 2.9700067043304443" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1326_108">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1326_108" x1="3.92045" y1="4.49965" x2="4.84975" y2="21.2141" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1326_108" x1="14.1004" y1="14.8242" x2="17.0209" y2="14.6618" gradientUnits="userSpaceOnUse">
        <stop stop-color="#CFB258" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

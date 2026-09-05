import React from 'react';
import classNames from 'classnames';
import { PA_SYSTEM_ICON_DEFAULT_SIZE } from '../system/defaults';
import rootStyles from '../system/PaSystemIconRoot.module.less';
import type { IPaSystemIconProps } from '../system/types';

export const PaBizIconTabMainActive: React.FC<IPaSystemIconProps> = ({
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
    <g filter="url(#filter0_n_1327_12)">
      <path d="M2 8.42661C2 8.19173 2.19041 8.00131 2.4253 8.00131H12.5747C12.8096 8.00131 13 8.19173 13 8.42661V17.576C13 17.8109 12.8096 18.0013 12.5747 18.0013H2.4253C2.19041 18.0013 2 17.8109 2 17.576V8.42661Z" fill="url(#paint0_linear_1327_12)" />
    </g>
    <g filter="url(#filter1_n_1327_12)">
      <path d="M17 8.42661C17 8.19173 17.1904 8.00131 17.4253 8.00131H21.5747C21.8096 8.00131 22 8.19173 22 8.42661V17.576C22 17.8109 21.8096 18.0013 21.5747 18.0013H17.4253C17.1904 18.0013 17 17.8109 17 17.576V8.42661Z" fill="url(#paint1_linear_1327_12)" />
    </g>
    <path d="M7.71301 11.1291L7.46701 11.6951C7.42857 11.7872 7.36371 11.866 7.28061 11.9213C7.19751 11.9767 7.09987 12.0063 7.00001 12.0063C6.90015 12.0063 6.80252 11.9767 6.71942 11.9213C6.63632 11.866 6.57146 11.7872 6.53301 11.6951L6.28701 11.1291C5.8545 10.1278 5.0624 9.32499 4.06702 8.87907L3.30802 8.54007C3.21594 8.49771 3.13794 8.42984 3.08325 8.3445C3.02857 8.25916 2.99951 8.15993 2.99951 8.05857C2.99951 7.95722 3.02857 7.85799 3.08325 7.77264C3.13794 7.6873 3.21594 7.61943 3.30802 7.57707L4.02502 7.25807C5.04542 6.79945 5.85107 5.96696 6.27601 4.93208L6.53001 4.32108C6.56717 4.22643 6.63198 4.14518 6.716 4.08791C6.80001 4.03063 6.89933 4 7.00101 4C7.10269 4 7.20201 4.03063 7.28603 4.08791C7.37004 4.14518 7.43485 4.22643 7.47201 4.32108L7.72501 4.93108C8.1495 5.96615 8.9548 6.79901 9.97501 7.25807L10.693 7.57807C10.7848 7.62055 10.8625 7.68841 10.917 7.77365C10.9715 7.85888 11.0004 7.95792 11.0004 8.05907C11.0004 8.16022 10.9715 8.25927 10.917 8.3445C10.8625 8.42973 10.7848 8.49759 10.693 8.54007L9.93301 8.87807C8.93782 9.32443 8.14608 10.1276 7.71401 11.1291" fill="#2B2D28" />
    <path d="M15 19.4995V6.49948M15 19.4995H17.5M15 19.4995H12.5M15 6.49948H12M15 6.49948H17.5" stroke="#2B2D28" strokeWidth="1.2759" />
    <defs>
      <filter id="filter0_n_1327_12" x="2" y="8.00131" width="11" height="9.99997" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.918792724609375 3.918792724609375" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1327_12">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="filter1_n_1327_12" x="17" y="8.00131" width="5" height="9.99997" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence type="fractalNoise" baseFrequency="3.918792724609375 3.918792724609375" stitchTiles="stitch" numOctaves="3" result="noise" seed="5386" />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1327_12">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <linearGradient id="paint0_linear_1327_12" x1="2.39286" y1="18.0013" x2="13.7617" y2="17.306" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paint1_linear_1327_12" x1="17.1786" y1="18.0013" x2="22.3616" y2="17.8572" gradientUnits="userSpaceOnUse">
        <stop stop-color="#EFCB58" />
        <stop offset="1" stop-color="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

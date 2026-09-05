import React, { useId } from 'react';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import s from './index.module.less';

export interface IHojoAddVoiceprintCardProps {
  title: string;
  className?: string;
}

/** Figma 2677:1447；外壳使用通用 HojoMobileCard，内层为麦克风 + 加号 + 文案 */
const HojoAddVoiceprintCard: React.FC<IHojoAddVoiceprintCardProps> = ({ title, className }) => {
  const rid = useId().replace(/:/g, '');
  const fid = `vpcard-filter-${rid}`;
  const gid = `vpcard-grad-${rid}`;

  return (
    <HojoMobileCard maxWidth="full" className={className} style={{ minHeight: 138 }}>
      <div className={s.inner}>
        <svg
          className={s.mic}
          width={36}
          height={36}
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <defs>
            <filter
              id={fid}
              x="4.55922"
              y="0"
              width="10.9434"
              height="20.063"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="3.3333332538604736 3.3333332538604736"
                stitchTiles="stitch"
                numOctaves="3"
                result="noise"
                seed="5386"
              />
              <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA
                  type="discrete"
                  tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "
                />
              </feComponentTransfer>
              <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.05)" result="color1Flood" />
              <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
              <feMerge result="effect1_noise">
                <feMergeNode in="shape" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <linearGradient id={gid} x1="4.95006" y1="20.063" x2="16.2924" y2="19.719" gradientUnits="userSpaceOnUse">
              <stop stopColor="#CFB258" />
              <stop offset="1" stopColor="#FFF1C7" />
            </linearGradient>
          </defs>
          <g transform="translate(3.88 3.53)">
            <svg x="9.12" y="5.47" width="18.239" height="23.709" viewBox="0 0 20.063 24.6213" overflow="visible">
              <g filter={`url(#${fid})`}>
                <path
                  d="M4.55922 5.47172C4.55922 2.44977 7.00899 0 10.0309 0V0C13.0529 0 15.5027 2.44977 15.5027 5.47172V14.5913C15.5027 17.6132 13.0529 20.063 10.0309 20.063V20.063C7.00899 20.063 4.55922 17.6132 4.55922 14.5912V5.47172Z"
                  fill={`url(#${gid})`}
                />
              </g>
              <path
                d="M0.911953 14.5898C0.911953 19.6264 4.99491 23.7094 10.0315 23.7094C15.0681 23.7094 19.151 19.6264 19.151 14.5898"
                stroke="#2B2D28"
                strokeWidth="1.82391"
              />
            </svg>
            <svg x="18.1116" y="4.7916" width="9.5904" height="9.5904" viewBox="0 0 9.59082 9.59082">
              <path
                d="M5.99414 3.59668H9.59082V5.99414H5.99414V9.59082H3.59668V5.99414H0V3.59668H3.59668V0H5.99414V3.59668Z"
                fill="#2B2D28"
              />
            </svg>
          </g>
        </svg>
        <span className={`cnHeadlineXsStrong ${s.title}`}>{title}</span>
      </div>
    </HojoMobileCard>
  );
};

export default HojoAddVoiceprintCard;

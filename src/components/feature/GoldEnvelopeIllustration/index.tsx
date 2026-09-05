import React from 'react';
import s from './index.module.less';

/**
 * 导出数据完成页 · 金信封插画（Frame 2147209129 / Figma 3079:17248）。
 * 须内联 SVG：`foreignObject`、`feTurbulence` 等用 `img` 引用时常不渲染。
 */
const GoldEnvelopeIllustration: React.FC = () => (
  <svg
    className={s.img}
    width={80}
    height={80}
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <g filter="url(#paGoldEnv_f0)">
      <path
        d="M56.182 14C57.186 14 58 14.814 58 15.818L58 48.182C58 49.186 57.186 50 56.182 50L9.81803 50C8.81396 50 8 49.186 8 48.182L8 15.818C8 14.814 8.81396 14 9.81803 14L56.182 14Z"
        fill="url(#paGoldEnv_p0)"
      />
    </g>
    <g filter="url(#paGoldEnv_f1)">
      <rect
        x={67}
        y={36}
        width={23}
        height={29}
        rx={1.81803}
        transform="rotate(90 67 36)"
        fill="url(#paGoldEnv_p1)"
      />
    </g>
    <path
      d="M57 30H69.3701C70.2703 30 71 30.7297 71 31.6299V44"
      stroke="#2B2D28"
      strokeWidth={2}
    />
    <path d="M15 22L33 32L51 22" stroke="#2B2D28" strokeWidth={2} />
    <g filter="url(#paGoldEnv_f2)">
      <g clipPath="url(#paGoldEnv_clipCoin)">
        <g transform="matrix(0.006 -0.0035 0.0036611 0.00627618 28 60)">
          <foreignObject x={-1575.13} y={-1575.13} width={3150.26} height={3150.26}>
            <div
              xmlns="http://www.w3.org/1999/xhtml"
              style={{
                background:
                  'conic-gradient(from 90deg, rgba(206, 178, 88, 1) 0deg, rgba(255, 241, 199, 1) 360deg)',
                height: '100%',
                width: '100%',
                opacity: 1,
              }}
            />
          </foreignObject>
        </g>
      </g>
    </g>
    <circle cx={45.5} cy={47.5} r={1.5} fill="#2B2D28" />
    <circle cx={52.5} cy={47.5} r={1.5} fill="#2B2D28" />
    <circle cx={59.5} cy={47.5} r={1.5} fill="#2B2D28" />
    <defs>
      <filter id="paGoldEnv_f0" x={8} y={14} width={50} height={36} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence
          type="fractalNoise"
          baseFrequency="3.3333332538604736 3.3333332538604736"
          stitchTiles="stitch"
          numOctaves={3}
          result="noise"
          seed={5386}
        />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA
            type="discrete"
            tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "
          />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.08)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_0">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="paGoldEnv_f1" x={38} y={36} width={29} height={23} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence
          type="fractalNoise"
          baseFrequency="3.3333332538604736 3.3333332538604736"
          stitchTiles="stitch"
          numOctaves={3}
          result="noise"
          seed={5386}
        />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA
            type="discrete"
            tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "
          />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.08)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_1">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <filter id="paGoldEnv_f2" x={21} y={53} width={14} height={14} filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
        <feTurbulence
          type="fractalNoise"
          baseFrequency="3.3333332538604736 3.3333332538604736"
          stitchTiles="stitch"
          numOctaves={3}
          result="noise"
          seed={5386}
        />
        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
          <feFuncA
            type="discrete"
            tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "
          />
        </feComponentTransfer>
        <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
        <feFlood floodColor="rgba(0, 0, 0, 0.08)" result="color1Flood" />
        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
        <feMerge result="effect1_noise_2">
          <feMergeNode in="shape" />
          <feMergeNode in="color1" />
        </feMerge>
      </filter>
      <clipPath id="paGoldEnv_clipCoin">
        <circle cx={28} cy={60} r={7} />
      </clipPath>
      <linearGradient id="paGoldEnv_p0" x1={7.99999} y1={15.2857} x2={9.49261} y2={52.5725} gradientUnits="userSpaceOnUse">
        <stop stopColor="#CFB258" />
        <stop offset={1} stopColor="#FFF1C7" />
      </linearGradient>
      <linearGradient id="paGoldEnv_p1" x1={67.8214} y1={65} x2={91.6354} y2={63.9499} gradientUnits="userSpaceOnUse">
        <stop stopColor="#CFB258" />
        <stop offset={1} stopColor="#FFF1C7" />
      </linearGradient>
    </defs>
  </svg>
);

export default GoldEnvelopeIllustration;

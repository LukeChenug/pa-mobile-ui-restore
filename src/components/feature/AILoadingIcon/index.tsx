import { motion } from 'motion/react';
import svgPaths from './svgPaths';
import { useMemo } from 'react';
import s from './index.module.less';

// 生成环绕轨道路径
const generateOrbitPath = (
  radiusMajor: number,
  radiusMinor: number,
  rotationDeg: number,
  steps: number = 80,
) => {
  const x: number[] = [];
  const y: number[] = [];
  const scale: number[] = [];
  const zIndex: number[] = []; // 用z-index控制前后遮挡

  const rotRad = (rotationDeg * Math.PI) / 180;
  const cosRot = Math.cos(rotRad);
  const sinRot = Math.sin(rotRad);

  for (let i = 0; i <= steps; i++) {
    const t = Math.PI + (i / steps) * 2 * Math.PI;

    const ux = radiusMajor * Math.cos(t);
    const uy = radiusMinor * Math.sin(t);

    const rx = ux * cosRot - uy * sinRot;
    const ry = ux * sinRot + uy * cosRot;

    // 3D深度效果
    const depth = Math.sin(t);
    const sc = 1 + depth * 0.35;

    x.push(rx + 10);
    y.push(ry + 6);
    scale.push(sc);

    // 根据深度决定z-index（金球z-index=100，前面90，后面30）
    zIndex.push(depth > 0 ? 90 : 30);
  }

  return { x, y, scale, zIndex };
};

// 创建滞后的轨道（用于拖尾效果）
const createLaggedOrbit = (
  baseOrbit: ReturnType<typeof generateOrbitPath>,
  lagSteps: number,
  opacityFactor: number,
  scaleFactor: number,
) => {
  const rotate = <T>(arr: T[]): T[] => {
    if (lagSteps === 0) return arr;
    const uniquePoints = arr.slice(0, -1);
    const effectiveLag = lagSteps % uniquePoints.length;
    const rotated = [
      ...uniquePoints.slice(-effectiveLag),
      ...uniquePoints.slice(0, -effectiveLag),
    ];
    return [...rotated, rotated[0]];
  };

  return {
    x: rotate(baseOrbit.x),
    y: rotate(baseOrbit.y),
    scale: rotate(baseOrbit.scale).map(sc => sc * scaleFactor),
    zIndex: rotate(baseOrbit.zIndex),
    opacityFactor, // 保留用于透明度渐变
  };
};

// 彗星尾巴效果的卫星组件
const CometSatellite = ({
  orbit,
  duration,
  blur = 0,
  size = 2.778,
  color = 'black',
  delay = 0,
  opacityMultiplier = 1,
}: {
  orbit: ReturnType<typeof generateOrbitPath> & { opacityFactor?: number }; 
  duration: number; 
  blur?: number;
  size?: number;
  color?: string;
  delay?: number;
  opacityMultiplier?: number;
}) => {
  const transition = {
    repeat: Infinity,
    duration: duration,
    ease: 'linear' as const,
    times: orbit.x.map((_, i) => i / (orbit.x.length - 1)),
    delay: delay,
  };

  const opacity = orbit.opacityFactor ?? opacityMultiplier;

  const style = {
    filter: blur > 0 ? `blur(${blur}px)` : 'none',
    width: `${size}px`,
    height: `${size}px`,
    opacity: opacity,
  };

  return (
    <motion.div
      className={s.satellite}
      style={style}
      initial={{ x: orbit.x[0], y: orbit.y[0], scale: orbit.scale[0], zIndex: orbit.zIndex[0] }}
      animate={{ x: orbit.x, y: orbit.y, scale: orbit.scale, zIndex: orbit.zIndex }}
      transition={transition}
    >
      <svg className={s.satelliteSvg} fill="none" viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} fill={color} r={size / 2} />
      </svg>
    </motion.div>
  );
};

export default function AILoadingIcon({ size = 40 }: { size?: number }) {
  // 单条轨道: 45度，长轴14、短轴6、Y偏移6
  const mainOrbit = useMemo(() => generateOrbitPath(14, 6, 45, 80), []);
  const tail1 = useMemo(() => createLaggedOrbit(mainOrbit, 1, 0.5, 0.95), [mainOrbit]);
  const tail2 = useMemo(() => createLaggedOrbit(mainOrbit, 2, 0.35, 0.9), [mainOrbit]);
  const tail3 = useMemo(() => createLaggedOrbit(mainOrbit, 3, 0.22, 0.85), [mainOrbit]);
  const tail4 = useMemo(() => createLaggedOrbit(mainOrbit, 4, 0.14, 0.8), [mainOrbit]);
  const tail5 = useMemo(() => createLaggedOrbit(mainOrbit, 5, 0.08, 0.75), [mainOrbit]);
  const tail6 = useMemo(() => createLaggedOrbit(mainOrbit, 6, 0.04, 0.7), [mainOrbit]);

  const duration = 2;
  const scaleRatio = size / 24;

  return (
    <div className={s.container} style={{ width: size, height: size }}>
      <div className={s.inner} style={{ transform: `scale(${scaleRatio})` }}>
        {/* 金色球浮动容器 - 更丝滑的动画 */}
        <motion.div
          className={s.floatingWrapper}
          animate={{ y: [0, -1.2, 0, 1.2, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: [0.45, 0, 0.55, 1], // 自定义贝塞尔曲线，更平滑
            times: [0, 0.25, 0.5, 0.75, 1], // 均匀分布关键帧
          }}
        >
          {/* 中心金色球 */}
          <div className={s.goldBall}>
            <svg className={s.goldBallSvg} fill="none" preserveAspectRatio="none" viewBox="0 0 12.2222 12.2222">
              <g filter="url(#filter0_n_ai_icon)">
                <circle cx="6.11111" cy="6.11111" fill="url(#paint0_linear_ai_icon)" r="6.11111" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="20" id="filter0_n_ai_icon" width="20" x="-4" y="-4">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feTurbulence baseFrequency="3.6 3.6" numOctaves="3" result="noise" seed="5386" stitchTiles="stitch" type="fractalNoise" />
                  <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
                  <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                    <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
                  </feComponentTransfer>
                  <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
                  <feFlood floodColor="rgba(0, 0, 0, 0.05)" result="color1Flood" />
                  <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
                  <feMerge result="effect1_noise">
                    <feMergeNode in="shape" />
                    <feMergeNode in="color1" />
                  </feMerge>
                </filter>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_ai_icon" x1="0.436508" x2="13.0768" y1="12.2222" y2="11.5194">
                  <stop stopColor="#CFB258" />
                  <stop offset="1" stopColor="#FFF1C7" />
                </linearGradient>
              </defs>
            </svg>

            {/* 阴影装饰 */}
            <div className={s.shadowOverlay}>
              <svg className={s.shadowSvg} fill="none" preserveAspectRatio="none" viewBox="0 0 7.34275 9.28559">
                <g filter="url(#filter1_n_ai_icon)">
                  <mask fill="black" height="10" id="path-1-outside-1_ai" maskUnits="userSpaceOnUse" width="8" x="-0.435023" y="-0.444444">
                    <rect fill="white" height="10" width="8" x="-0.435023" y="-0.444444" />
                    <path d={svgPaths.p37064880} />
                  </mask>
                  <path d={svgPaths.p37064880} mask="url(#path-1-outside-1_ai)" stroke="black" strokeWidth="1.11111" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="14" id="filter1_n_ai_icon" width="12" x="-2" y="-2">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feTurbulence baseFrequency="3.6 3.6" numOctaves="3" result="noise" seed="5386" stitchTiles="stitch" type="fractalNoise" />
                    <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
                    <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                      <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
                    </feComponentTransfer>
                    <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
                    <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
                    <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
                    <feMerge result="effect1_noise">
                      <feMergeNode in="shape" />
                      <feMergeNode in="color1" />
                    </feMerge>
                  </filter>
                </defs>
              </svg>
            </div>
          </div>

          {/* 装饰弧线 */}
          <div className={s.decorativeArc}>
            <div className={s.arcRotate}>
              <div className={s.arcInner}>
                <svg className={s.arcSvg} fill="none" preserveAspectRatio="none" viewBox="0 0 1.90448 2.27231">
                  <path d={svgPaths.p3cc33b00} stroke="black" strokeWidth="1.11111" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 彗星拖尾 - 尾部灰色，头部深色 */}
        <CometSatellite orbit={tail6} duration={duration} blur={2} size={1.8} color="#8B8B8B" />
        <CometSatellite orbit={tail5} duration={duration} blur={1.5} size={2.0} color="#8B8B8B" />
        <CometSatellite orbit={tail4} duration={duration} blur={1.0} size={2.2} color="#8B8B8B" />
        <CometSatellite orbit={tail3} duration={duration} blur={0.7} size={2.4} color="#8B8B8B" />
        <CometSatellite orbit={tail2} duration={duration} blur={0.4} size={2.5} color="#8B8B8B" />
        <CometSatellite orbit={tail1} duration={duration} blur={0.2} size={2.6} color="#8B8B8B" />
        <CometSatellite orbit={mainOrbit} duration={duration} blur={0} size={2.8} color="black" opacityMultiplier={1} />
      </div>
    </div>
  );
}

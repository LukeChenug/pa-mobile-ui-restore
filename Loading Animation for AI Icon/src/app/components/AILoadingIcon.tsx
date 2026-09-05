import { motion } from "motion/react";
import svgPaths from "@/imports/svg-ian5k5qj2s";
import { useMemo } from "react";

// Generate orbital keyframes
const generateOrbitPath = (
  radiusMajor: number,
  radiusMinor: number,
  rotationDeg: number,
  steps: number = 60
) => {
  const x: number[] = [];
  const y: number[] = [];
  const scale: number[] = [];
  const opacityFront: number[] = [];
  const opacityBack: number[] = [];
  
  // Convert rotation to radians
  const rotRad = (rotationDeg * Math.PI) / 180;
  const cosRot = Math.cos(rotRad);
  const sinRot = Math.sin(rotRad);

  // We iterate t from PI to 3PI to start from Top-Left
  for (let i = 0; i <= steps; i++) {
    const t = Math.PI + (i / steps) * 2 * Math.PI;
    
    // Unrotated ellipse coordinates
    const ux = radiusMajor * Math.cos(t);
    const uy = radiusMinor * Math.sin(t);
    
    // Rotate coordinates for the diagonal axis
    const rx = ux * cosRot - uy * sinRot;
    const ry = ux * sinRot + uy * cosRot;
    
    // Determine 3D depth
    const depth = Math.sin(t); 
    
    // Adjust scale: More dramatic range for "Lively" 3D feel
    const s = 1 + depth * 0.4;
    
    x.push(rx + 10); // Center offset
    y.push(ry + 10); // Center offset
    scale.push(s);
    
    // Determine visibility based on depth
    if (depth > 0) {
      opacityFront.push(1);
      opacityBack.push(0);
    } else {
      opacityFront.push(0);
      opacityBack.push(1);
    }
  }

  return { x, y, scale, opacityFront, opacityBack };
};

// Helper to rotate arrays for lagged animation (creates the "tail" effect)
const prepareLaggedOrbit = (
  baseOrbit: ReturnType<typeof generateOrbitPath>,
  lagSteps: number,
  opacityFactor: number,
  scaleFactor: number
) => {
  const rotate = (arr: number[]) => {
    if (lagSteps === 0) return arr;
    const len = arr.length;
    const effectiveLag = lagSteps % len;
    
    // Rotate array elements to create lag
    const uniquePoints = arr.slice(0, arr.length - 1);
    const rotatedUnique = [
      ...uniquePoints.slice(-effectiveLag),
      ...uniquePoints.slice(0, -effectiveLag)
    ];
    // Close the loop
    return [...rotatedUnique, rotatedUnique[0]];
  };

  return {
    x: rotate(baseOrbit.x),
    y: rotate(baseOrbit.y),
    scale: rotate(baseOrbit.scale).map(s => s * scaleFactor),
    opacityFront: rotate(baseOrbit.opacityFront).map(o => o * opacityFactor),
    opacityBack: rotate(baseOrbit.opacityBack).map(o => o * opacityFactor),
  };
};

const Satellite = ({ 
  orbit, 
  duration, 
  zIndexFront, 
  zIndexBack, 
  blur = 0 
}: { 
  orbit: ReturnType<typeof generateOrbitPath>, 
  duration: number, 
  zIndexFront: number, 
  zIndexBack: number,
  blur?: number
}) => {
  const animateCommon = {
    x: orbit.x,
    y: orbit.y,
    scale: orbit.scale,
  };
  
  const transitionCommon = {
    repeat: Infinity,
    duration: duration,
    ease: "linear",
    times: orbit.x.map((_, i) => i / (orbit.x.length - 1))
  };

  const styleCommon = {
    filter: blur > 0 ? `blur(${blur}px)` : 'none'
  };

  return (
    <>
      {/* Back Satellite */}
      <motion.div
        className="absolute w-[2.778px] h-[2.778px]"
        style={{ ...styleCommon, zIndex: zIndexBack }}
        initial={{ 
          x: orbit.x[0], 
          y: orbit.y[0], 
          scale: orbit.scale[0], 
          opacity: orbit.opacityBack[0] 
        }}
        animate={{ 
          ...animateCommon, 
          opacity: orbit.opacityBack 
        }}
        transition={transitionCommon}
      >
        <svg className="block size-full overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 2.77778 2.77778">
          <circle cx="1.38889" cy="1.38889" fill="var(--fill-0, black)" r="1.38889" />
        </svg>
      </motion.div>

      {/* Front Satellite */}
      <motion.div
        className="absolute w-[2.778px] h-[2.778px]"
        style={{ ...styleCommon, zIndex: zIndexFront }}
        initial={{ 
          x: orbit.x[0], 
          y: orbit.y[0], 
          scale: orbit.scale[0], 
          opacity: orbit.opacityFront[0] 
        }}
        animate={{ 
          ...animateCommon, 
          opacity: orbit.opacityFront 
        }}
        transition={transitionCommon}
      >
        <svg className="block size-full overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 2.77778 2.77778">
          <circle cx="1.38889" cy="1.38889" fill="var(--fill-0, black)" r="1.38889" />
        </svg>
      </motion.div>
    </>
  );
};

function Knowledge() {
  const baseOrbit = useMemo(() => generateOrbitPath(14, 5.5, -45), []);
  const tail1Orbit = useMemo(() => prepareLaggedOrbit(baseOrbit, 1, 0.5, 0.9), [baseOrbit]);
  const tail2Orbit = useMemo(() => prepareLaggedOrbit(baseOrbit, 2, 0.2, 0.8), [baseOrbit]);

  const duration = 1.8;

  return (
    <div className="absolute aspect-[24/24] left-0 overflow-visible right-0 top-0">
      
      {/* 2. Central Gold Ball - Middle Layer (Z=20) */}
      <div className="absolute left-[3.89px] size-[12.222px] top-[3.97px] z-20">
        <svg className="block size-full overflow-visible relative z-10" fill="none" preserveAspectRatio="none" viewBox="0 0 12.2222 12.2222">
          {/* Static Ball (Removed breathing and scan animations) */}
          <g filter="url(#filter0_n_0_89)" id="Ellipse 24122">
            <circle cx="6.11111" cy="6.11111" fill="url(#paint0_linear_0_89)" r="6.11111" />
          </g>

          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="20" id="filter0_n_0_89" width="20" x="-4" y="-4">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feTurbulence baseFrequency="3.600001335144043 3.600001335144043" numOctaves="3" result="noise" seed="5386" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.05)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect1_noise_0_89">
                <feMergeNode in="shape" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_0_89" x1="0.436508" x2="13.0768" y1="12.2222" y2="11.5194">
              <stop stopColor="#CFB258" />
              <stop offset="1" stopColor="#FFF1C7" />
            </linearGradient>
          </defs>
        </svg>

        {/* Shadow Overlay */}
        <div className="absolute inset-[-4.55%_-4.55%_28.57%_44.47%] pointer-events-none z-20">
          <svg className="block size-full overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 7.34275 9.28559">
            <g filter="url(#filter0_n_0_87)" id="Ellipse 24124">
              <mask fill="black" height="10" id="path-1-outside-1_0_87" maskUnits="userSpaceOnUse" width="8" x="-0.435023" y="-0.444444">
                <rect fill="white" height="10" width="8" x="-0.435023" y="-0.444444" />
                <path d={svgPaths.p37064880} />
              </mask>
              <path d={svgPaths.p37064880} mask="url(#path-1-outside-1_0_87)" stroke="var(--stroke-0, black)" strokeWidth="1.11111" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="14" id="filter0_n_0_87" width="12" x="-2" y="-2">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feTurbulence baseFrequency="3.600001335144043 3.600001335144043" numOctaves="3" result="noise" seed="5386" stitchTiles="stitch" type="fractalNoise" />
                <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
                <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                  <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
                </feComponentTransfer>
                <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
                <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
                <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
                <feMerge result="effect1_noise_0_87">
                  <feMergeNode in="shape" />
                  <feMergeNode in="color1" />
                </feMerge>
              </filter>
            </defs>
          </svg>
        </div>
      </div>

      {/* 3. Decorative Arc/Sparkle - Z=25 */}
      <div className="absolute flex items-center justify-center left-[1.71px] size-[16.583px] top-[1.83px] z-25" style={{ "--transform-inner-width": "300", "--transform-inner-height": "150" } as React.CSSProperties}>
        <div className="flex-none rotate-[150deg]">
          <div className="relative size-[12.14px]">
            <div className="absolute inset-[17.73%_-2%_63.55%_86.31%]">
              <svg className="block size-full overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 1.90448 2.27231">
                <g filter="url(#filter0_n_0_85)" id="Ellipse 24125">
                  <mask fill="black" height="3" id="path-1-outside-1_0_85" maskUnits="userSpaceOnUse" width="3" x="-0.477859" y="-0.152815">
                    <rect fill="white" height="3" width="3" x="-0.477859" y="-0.152815" />
                    <path d={svgPaths.p3cc33b00} />
                  </mask>
                  <path d={svgPaths.p3cc33b00} mask="url(#path-1-outside-1_0_85)" stroke="var(--stroke-0, black)" strokeWidth="1.11111" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="6" id="filter0_n_0_85" width="6" x="-2" y="-2">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feTurbulence baseFrequency="3.600001335144043 3.600001335144043" numOctaves="3" result="noise" seed="5386" stitchTiles="stitch" type="fractalNoise" />
                    <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
                    <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                      <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" type="discrete" />
                    </feComponentTransfer>
                    <feComposite in="coloredNoise1" in2="shape" operator="in" result="noise1Clipped" />
                    <feFlood floodColor="rgba(0, 0, 0, 0.13)" result="color1Flood" />
                    <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
                    <feMerge result="effect1_noise_0_85">
                      <feMergeNode in="shape" />
                      <feMergeNode in="color1" />
                    </feMerge>
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Satellites with trails */}
      {/* Trail 2 (Faintest, Smallest, Some Lag) */}
      <Satellite 
        orbit={tail2Orbit} 
        duration={duration} 
        zIndexFront={28} 
        zIndexBack={8} 
        blur={0.6}
      />
      
      {/* Trail 1 (Faint, Smaller, Very Little Lag) */}
      <Satellite 
        orbit={tail1Orbit} 
        duration={duration} 
        zIndexFront={29} 
        zIndexBack={9} 
        blur={0.3}
      />

      {/* Main Satellite (Solid, Normal Size, No Lag) */}
      <Satellite 
        orbit={baseOrbit} 
        duration={duration} 
        zIndexFront={30} 
        zIndexBack={10} 
      />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute aspect-[25.765125274658203/25.765125274658203] contents left-0 right-0 top-0">
      <Knowledge />
    </div>
  );
}

export default function AILoadingIcon() {
  return (
    <div className="relative size-[24px]">
      <Group />
    </div>
  );
}

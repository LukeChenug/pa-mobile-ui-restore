import React from 'react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="w-[402px] h-[874px] mx-auto overflow-hidden relative bg-white shadow-2xl">
      <div className="relative size-full" data-name="翻译模式-开启-收音中" style={{ backgroundImage: "linear-gradient(153.19deg, rgb(252, 252, 252) 3.0366%, rgb(241, 241, 241) 51.462%)" }}>
        {/* Adjusted left position to center the wave (-399px) and bottom position for better visibility */}
        <div className="absolute bottom-[-10px] h-[400px] left-[-399px] w-[1199.21px] z-0" data-name="Union">
          <div className="absolute inset-[-18.93%_-4.6%]">
            <svg className="block size-full overflow-visible" fill="none" preserveAspectRatio="none" viewBox="0 0 1309.58 401.854">
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="401.854" id="filter0_fn_10_2332" width="1309.58" x="0" y="-4.7055e-08">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feGaussianBlur result="effect1_foregroundBlur_10_2332" stdDeviation="27.5933" />
                  <feTurbulence baseFrequency="2.1744449138641357 2.1744449138641357" numOctaves="3" result="noise" seed="5386" stitchTiles="stitch" type="fractalNoise" />
                  <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
                  <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                    <feFuncA type="discrete" />
                  </feComponentTransfer>
                  <feComposite in="coloredNoise1" in2="effect1_foregroundBlur_10_2332" operator="in" result="noise1Clipped" />
                  <feFlood floodColor="rgba(79, 76, 56, 0.3)" result="color1Flood" />
                  <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
                  <feMerge result="effect2_noise_10_2332">
                    <feMergeNode in="effect1_foregroundBlur_10_2332" />
                    <feMergeNode in="color1" />
                  </feMerge>
                </filter>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_10_2332" x1="740.816" x2="741.539" y1="114.888" y2="346.665">
                  <stop offset="0.141044" stopColor="#D9D2A7" stopOpacity="0.4" />
                  <stop offset="0.508338" stopColor="#D9D2A7" />
                  <stop offset="0.784075" stopColor="#D9D2A7" />
                  <stop offset="1" stopColor="#D9D2A7" />
                </linearGradient>
              </defs>

              <g filter="url(#filter0_fn_10_2332)">
                {/* Base Foundation */}
                <motion.ellipse
                  cx="655" cy="470" rx="750" ry="170"
                  fill="url(#paint0_linear_10_2332)"
                  fillOpacity="0.4"
                  animate={{
                    ry: [170, 190, 170],
                    cy: [470, 465, 470],
                    cx: [655, 650, 660, 655],
                  }}
                  transition={{
                    duration: 9,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Peak 1 - Far Left (Medium-Low) */}
                <motion.ellipse
                  cx="445" cy="440" rx="90" ry="140"
                  fill="url(#paint0_linear_10_2332)"
                  fillOpacity="0.7"
                  animate={{
                    ry: [140, 170, 120, 160, 140],
                    rx: [90, 75, 100, 80, 90],
                    cy: [440, 425, 450, 430, 440],
                    cx: [445, 495, 400, 475, 445], // Drifting +/- 50px
                  }}
                  transition={{
                    duration: 7.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0,
                  }}
                />

                {/* Peak 2 - Center Left (High/Dominant) */}
                <motion.ellipse
                  cx="585" cy="425" rx="100" ry="190"
                  fill="url(#paint0_linear_10_2332)"
                  fillOpacity="0.8"
                  animate={{
                    ry: [190, 240, 170, 220, 190],
                    rx: [100, 85, 110, 90, 100],
                    cy: [425, 400, 435, 410, 425],
                    cx: [585, 535, 630, 560, 585], // Drifting +/- 50px
                  }}
                  transition={{
                    duration: 6.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.8,
                  }}
                />

                {/* Peak 3 - Center Right (Raised from Valley) */}
                <motion.ellipse
                  cx="725" cy="440" rx="95" ry="150"
                  fill="url(#paint0_linear_10_2332)"
                  fillOpacity="0.75"
                  animate={{
                    ry: [150, 185, 130, 175, 150],
                    rx: [95, 110, 90, 105, 95],
                    cy: [440, 420, 450, 430, 440],
                    cx: [725, 775, 680, 750, 725], // Drifting +/- 50px
                  }}
                  transition={{
                    duration: 7.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.5,
                  }}
                />

                {/* Peak 4 - Far Right (Medium-High) */}
                <motion.ellipse
                  cx="865" cy="430" rx="100" ry="170"
                  fill="url(#paint0_linear_10_2332)"
                  fillOpacity="0.7"
                  animate={{
                    ry: [170, 210, 150, 200, 170],
                    rx: [100, 80, 110, 90, 100],
                    cy: [430, 410, 440, 420, 430],
                    cx: [865, 815, 910, 840, 865], // Drifting +/- 50px
                  }}
                  transition={{
                    duration: 6.0,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 2.2,
                  }}
                />

                {/* Connectors (Bridging the 4 peaks with movement) */}
                <motion.ellipse
                  cx="515" cy="455" rx="60" ry="90"
                  fill="url(#paint0_linear_10_2332)"
                  fillOpacity="0.6"
                  animate={{ 
                    ry: [90, 110, 80, 100, 90], 
                    cy: [455, 450, 460, 455, 455],
                    cx: [515, 560, 470, 540, 515] // Drifting +/- 50px
                  }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.ellipse
                  cx="655" cy="455" rx="60" ry="90"
                  fill="url(#paint0_linear_10_2332)"
                  fillOpacity="0.6"
                  animate={{ 
                    ry: [90, 120, 80, 110, 90], 
                    cy: [455, 445, 460, 450, 455],
                    cx: [655, 610, 700, 630, 655] // Drifting +/- 50px
                  }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
                <motion.ellipse
                  cx="795" cy="455" rx="60" ry="90"
                  fill="url(#paint0_linear_10_2332)"
                  fillOpacity="0.6"
                  animate={{ 
                    ry: [90, 110, 80, 100, 90], 
                    cy: [455, 450, 460, 455, 455],
                    cx: [795, 840, 750, 820, 795] // Drifting +/- 50px
                  }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
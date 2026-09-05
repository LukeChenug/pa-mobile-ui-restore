import React, { useId, useEffect } from 'react';
import { motion, useAnimationControls } from 'motion/react';
import { lightWaveData, darkWaveData, WaveGradients } from '@/components/feature/LoadingWaveform/DynamicWaveformData';
import s from './DynamicWaveform.module.less';

const barVariants = {
  initial: { scaleY: 1.0 },
  animate: (i: number) => ({
    scaleY: [1.0, 1.4, 1.0],
    transition: {
      delay: i * 0.05,
      repeat: Infinity,
      duration: 1.5,
      ease: 'easeInOut',
    },
  }),
};

export function DynamicWaveform() {
  const maskId = useId();
  const maskControls = useAnimationControls();
  const opacityControls = useAnimationControls();

  useEffect(() => {
    const runAnimation = async () => {
      while (true) {
        // 重置状态
        await Promise.all([
          maskControls.set({ width: 0 }),
          opacityControls.set({ opacity: 1 }),
        ]);

        // 1. 进度动画 5s（匀速）
        await maskControls.start({
          width: 300,
          transition: {
            duration: 5,
            ease: 'linear',
          },
        });

        // 2. 停留 5s
        await new Promise((resolve) => setTimeout(resolve, 5000));

        // 3. 渐隐深色波形 0.5s
        await opacityControls.start({
          opacity: 0,
          transition: { duration: 0.5, ease: 'easeOut' },
        });

        // 短暂延迟后重新开始
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
    };

    runAnimation();
  }, [maskControls, opacityControls]);

  return (
    <div className={s.container}>
      {/* Shared Definitions */}
      <svg width="0" height="0" className={s.hiddenSvg}>
        <WaveGradients />
      </svg>

      {/* Base Layer: Light Wave */}
      <svg className={s.waveSvg} fill="none" preserveAspectRatio="none" viewBox="0 0 235.439 69.8325">
        <g id="light-wave-group">
          {lightWaveData.map((item, index) => (
            <motion.path
              key={`light-${index}`}
              custom={index}
              variants={barVariants}
              initial="initial"
              animate="animate"
              d={item.d}
              fill="url(#paint_light_unified)"
              opacity={item.opacity}
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
          ))}
        </g>
      </svg>

      {/* Progress Layer: Dark Wave */}
      <motion.div
        className={s.progressLayer}
        animate={opacityControls}
      >
        <svg className={s.waveSvg} fill="none" preserveAspectRatio="none" viewBox="0 0 235.439 40">
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse">
              <motion.rect
                x="0"
                y="-100"
                height="300"
                fill="white"
                animate={maskControls}
              />
            </mask>
          </defs>

          <g mask={`url(#${maskId})`}>
            {darkWaveData.map((item, index) => (
              <motion.path
                key={`dark-${index}`}
                custom={index}
                variants={barVariants}
                initial="initial"
                animate="animate"
                d={item.d}
                fill="url(#paint_dark_unified)"
                opacity={item.opacity}
                style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              />
            ))}
          </g>
        </svg>
      </motion.div>
    </div>
  );
}

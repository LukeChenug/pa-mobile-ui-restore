import React from 'react';
import { motion } from 'motion/react';
import i18n from '@/i18n/i18next-config';
import styles from './index.module.less';

const pulseDuration = 4;
const pulseTimes = [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9, 1];
const pulseScale = [1, 1.05, 1.02, 1.1, 1.05, 1.15, 1.02, 1.08, 1];
const pulseOpacity = [0.4, 0.8, 0.5, 0.9, 0.6, 1, 0.5, 0.8, 0.4];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'sonic-glow' }),
  };
}

export default function SonicGlowPage() {
  return (
    <div className={styles.container}>
      <svg className={styles.filterDefs} aria-hidden="true" focusable="false">
        <defs>
          <filter id="sonic-glow-grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.6" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      <div className={styles.globalNoise} aria-hidden="true" />
      <div className={styles.vignette} aria-hidden="true" />

      <div className={styles.scene}>
        <div className={styles.cardStage}>
          <div className={styles.glowAnchor} aria-hidden="true">
            <motion.div
              className={styles.glowGroup}
              animate={{ scale: pulseScale, opacity: pulseOpacity }}
              transition={{
                duration: pulseDuration,
                repeat: Infinity,
                times: pulseTimes,
                ease: 'easeInOut',
              }}
            >
              <div className={styles.glowBody}>
                <motion.div
                  className={styles.glowGrain}
                  animate={{
                    x: [0, 1, -1, 1, 0],
                    y: [0, -1, 1, -1, 0],
                  }}
                  transition={{
                    duration: 0.18,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              </div>
              <div className={styles.glowCore} />
              <div className={styles.glowHighlight} />
            </motion.div>
          </div>

          <div className={styles.card} />
        </div>
      </div>
    </div>
  );
}

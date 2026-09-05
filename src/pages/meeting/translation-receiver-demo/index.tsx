import React, { useEffect, useRef, useState } from 'react';
import i18n from '@/i18n/i18next-config';
import styles from './index.module.less';

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function pageConfig() {
  return {
    title: i18n.t('translationReceiverDemo.pageTitle', { ns: 'meeting-record' }),
  };
}

const TranslationReceiverDemoPage: React.FC = () => {
  const [displayLevel, setDisplayLevel] = useState(0);
  const [phase, setPhase] = useState(0);
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    let mounted = true;

    const tick = (timestamp: number) => {
      if (!mounted) return;

      const elapsedSeconds = timestamp / 1000;
      setPhase(elapsedSeconds);
      const primaryLoop = (Math.sin(elapsedSeconds * 3.2) + 1) / 2;
      const secondaryLoop = (Math.sin(elapsedSeconds * 1.6 + 0.9) + 1) / 2;
      const shapedLoop = Math.pow(primaryLoop, 1.15);
      const targetLevel = clamp(0.08 + shapedLoop * 0.8 + secondaryLoop * 0.12, 0.08, 1);

      setDisplayLevel((currentLevel) => currentLevel + (targetLevel - currentLevel) * 0.14);
      animationFrameRef.current = window.requestAnimationFrame(tick);
    };

    animationFrameRef.current = window.requestAnimationFrame(tick);

    return () => {
      mounted = false;
      if (animationFrameRef.current) {
        window.cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, []);

  const intensity = clamp(displayLevel, 0, 1);
  const boostedIntensity = clamp(intensity * 1.28, 0, 1.25);
  const auroraStyle = {
    '--aurora-opacity': (0.3 + boostedIntensity * 0.92).toFixed(3),
    '--aurora-core-width': `${(260 + boostedIntensity * 180).toFixed(1)}px`,
    '--aurora-core-height': `${(96 + boostedIntensity * 92).toFixed(1)}px`,
    '--aurora-blur': `${(56 + boostedIntensity * 84).toFixed(1)}px`,
    '--wave-lift-left': `${(-24 - boostedIntensity * 82 + Math.sin(phase * 4.6) * 24).toFixed(1)}px`,
    '--wave-lift-center': `${(-18 - boostedIntensity * 96 + Math.sin(phase * 5.3 + 0.9) * 30).toFixed(1)}px`,
    '--wave-lift-right': `${(-22 - boostedIntensity * 88 + Math.sin(phase * 4.9 + 1.8) * 26).toFixed(1)}px`,
    '--wave-scale-left': (0.92 + boostedIntensity * 0.76 + Math.sin(phase * 4.2) * 0.14).toFixed(3),
    '--wave-scale-center': (1.08 + boostedIntensity * 0.94 + Math.sin(phase * 5 + 0.8) * 0.18).toFixed(3),
    '--wave-scale-right': (0.98 + boostedIntensity * 0.82 + Math.sin(phase * 4.7 + 1.7) * 0.16).toFixed(3),
    '--wave-width-left': `${(180 + boostedIntensity * 90 + Math.sin(phase * 3.4) * 16).toFixed(1)}px`,
    '--wave-width-center': `${(220 + boostedIntensity * 120 + Math.sin(phase * 3.9 + 0.7) * 20).toFixed(1)}px`,
    '--wave-width-right': `${(190 + boostedIntensity * 100 + Math.sin(phase * 3.6 + 1.4) * 18).toFixed(1)}px`,
  } as React.CSSProperties;

  return (
    <div className={styles.page} style={auroraStyle}>
      <div className={styles.feedbackArea} aria-hidden="true">
        <div className={styles.auroraField}>
          <div className={`${styles.auroraLayer} ${styles.auroraBaseHalo}`} />
          <div className={`${styles.waveGlow} ${styles.waveGlowLeft}`} />
          <div className={`${styles.waveGlow} ${styles.waveGlowCenter}`} />
          <div className={`${styles.waveGlow} ${styles.waveGlowRight}`} />
          <div className={`${styles.auroraLayer} ${styles.auroraCore}`} />
        </div>
      </div>
    </div>
  );
};

export default TranslationReceiverDemoPage;

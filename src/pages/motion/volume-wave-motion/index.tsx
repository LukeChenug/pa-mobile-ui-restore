import React, { useEffect, useState } from 'react';
import Lottie from 'lottie-react';
import s from './index.module.less';

const LOTTIE_PATH = '/assets/pa/motion/motion-volume-wave.json?v=20260508-route-preview-5';

export function pageConfig() {
  return {
    title: 'Volume Wave Motion',
  };
}

export default function VolumeWaveMotionPage() {
  const [animationData, setAnimationData] = useState<unknown>(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadError(false);
    fetch(LOTTIE_PATH)
      .then((res) => {
        if (!res.ok) {
          throw new Error(String(res.status));
        }
        return res.json();
      })
      .then((json) => {
        if (!cancelled) {
          setAnimationData(json);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className={s.container}>
      <div className={s.content}>
        <div className={s.card}>
          {loadError ? (
            <span className={`cnBodyS ${s.error}`}>Lottie 加载失败</span>
          ) : animationData ? (
            <Lottie animationData={animationData} loop autoplay className={s.lottie} />
          ) : (
            <span className={`cnBodyS ${s.error}`}>加载中...</span>
          )}
        </div>
      </div>
    </div>
  );
}

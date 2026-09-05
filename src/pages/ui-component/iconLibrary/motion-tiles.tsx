import React, { useEffect, useState } from 'react';
import Lottie from 'lottie-react';
import { getIconAssetSrc } from './registry';
import { ICON_LIBRARY_COPY } from './copy';
import s from './index.module.less';

export interface IMotionLibraryItem {
  id: string;
  label: string;
  lottiePath: string;
}

export const MOTION_LIBRARY_ITEMS: readonly IMotionLibraryItem[] = [
  { id: 'motion-ai', label: 'Ai', lottiePath: 'pa/motion/motion-ai.json' },
  { id: 'motion-ai-loading', label: 'Ai Loading', lottiePath: 'pa/motion/motion-ai-loading.json' },
  { id: 'motion-calendar-import-loading', label: 'Calendar Import Loading', lottiePath: 'pa/motion/motion-calendar-import-loading.json' },
  { id: 'motion-check', label: 'Check', lottiePath: 'pa/motion/motion-check.json' },
  { id: 'motion-cloud-upload', label: 'Cloud Upload', lottiePath: 'pa/motion/motion-cloud-upload.json' },
  { id: 'motion-earphone-loading', label: 'Earphone Loading', lottiePath: 'pa/motion/motion-earphone-loading.json' },
  { id: 'motion-volume-wave', label: 'Volume Wave', lottiePath: 'pa/motion/motion-volume-wave.json' },
  { id: 'motion-record-motion', label: 'Record Motion', lottiePath: 'pa/motion/motion-record-motion.json' },
  { id: 'motion-assistant-loading-dark', label: 'Assistant Loading Dark', lottiePath: 'pa/motion/motion-assistant-loading-dark.json' },
  { id: 'motion-assistant-loading', label: 'Assistant Loading', lottiePath: 'pa/motion/motion-assistant-loading.json' },
  { id: 'motion-playing', label: 'Playing', lottiePath: 'pa/motion/motion-playing.json' },
  { id: 'motion-voice-message-gray', label: 'Voice Message Gray', lottiePath: 'pa/motion/motion-voice-message-gray.json' },
];

export const MOTION_JSON_VERSION = '20260626-voice-message-gray-text-absolute';

export function MotionLottieTile({
  item,
  onPreview,
}: {
  item: IMotionLibraryItem;
  onPreview: (item: IMotionLibraryItem) => void;
}) {
  const [animationData, setAnimationData] = useState<unknown>(null);
  const [loadError, setLoadError] = useState(false);
  const fileName = item.lottiePath.split('/').pop() ?? item.lottiePath;

  useEffect(() => {
    let cancelled = false;
    setLoadError(false);
    setAnimationData(null);
    fetch(`${getIconAssetSrc(item.lottiePath)}?v=${MOTION_JSON_VERSION}`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((json) => {
        if (!cancelled) setAnimationData(json);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [item.lottiePath]);

  return (
    <button
      type="button"
      className={s.cell}
      onClick={() => onPreview(item)}
      title={item.label}
    >
      <span className={`${s.preview} ${s.previewMotion}`}>
        {loadError ? (
          <span className={s.componentName}>{ICON_LIBRARY_COPY.motion.loadFail}</span>
        ) : animationData ? (
          <Lottie
            animationData={animationData}
            loop
            autoplay
            className={s.motionLottie}
          />
        ) : (
          <span className={s.componentName}>{ICON_LIBRARY_COPY.motion.loading}</span>
        )}
      </span>
      <span className={s.textInfo}>
        <span className={s.semanticName}>{item.label}</span>
        <span className={s.componentName}>{fileName}</span>
      </span>
    </button>
  );
}

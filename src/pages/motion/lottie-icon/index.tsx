import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import Lottie from 'lottie-react';

import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const LOTTIE_FILES = [
  { key: 'chatMotion', path: '/assets/chat motion.json' },
  { key: 'lottieIcon', path: '/assets/lottie-icon.json' },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'lottie-icon' }),
  };
}

export default function LottieIconPage() {
  const { t } = useTranslation('lottie-icon');
  const [animationData, setAnimationData] = useState<any>(null);
  const [currentFile, setCurrentFile] = useState(LOTTIE_FILES[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // 从 public 目录加载 JSON
    fetch(currentFile.path)
      .then((res) => res.json())
      .then((data) => {
        // 设置自定义资源路径，确保图片资源能正确加载
        if (data.assets) {
          data.assets.forEach((asset: any) => {
            if (asset.u && asset.p && !asset.p.startsWith('data:')) {
              // 确保路径正确（非嵌入式资源）
              asset.u = '/assets/images/';
            }
          });
        }
        setAnimationData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(t('loadError'), err);
        setLoading(false);
      });
  }, [currentFile, t]);

  return (
    <div className={s.container}>
      <div className={s.content}>
        <h1 className={s.title}>{t('title')}</h1>

        <div className={s.selector}>
          {LOTTIE_FILES.map((file) => (
            <button
              key={file.path}
              className={`${s.selectorBtn} ${currentFile.path === file.path ? s.active : ''}`}
              onClick={() => setCurrentFile(file)}
            >
              {t(`files.${file.key}`)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className={s.loading}>{t('loading')}</div>
        ) : animationData ? (
          <div className={s.animationWrapper}>
            <div className={s.iconContainer}>
              <Lottie
                key={currentFile.path}
                animationData={animationData}
                loop
                autoplay
                style={{
                  width: Math.max(animationData.w || 144, 120),
                  height: Math.max(animationData.h || 144, 120),
                }}
              />
            </div>
          </div>
        ) : null}

        <div className={s.info}>
          <p>{t('info.file', { name: t(`files.${currentFile.key}`) })}</p>
          <p>{t('info.size', { width: animationData?.w || 144, height: animationData?.h || 144 })}</p>
          <p>{t('info.frames', { value: animationData?.op || 30 })}</p>
          <p>{t('info.frameRate', { value: animationData?.fr || 30 })}</p>
        </div>
      </div>
    </div>
  );
}

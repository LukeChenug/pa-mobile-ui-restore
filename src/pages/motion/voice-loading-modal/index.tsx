import React from 'react';
import { useTranslation } from 'react-i18next';

import { DynamicWaveform } from '../components/DynamicWaveform';
import { PaIconClose } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'voice-loading-modal' }),
  };
}

export default function VoiceLoadingModalPage() {
  const { t } = useTranslation('voice-loading-modal');

  return (
    <div className={s.container}>
      {/* Card Container */}
      <div className={s.card}>
        {/* Card Header: Close Icon */}
        <div className={s.cardHeader}>
          {/* Close/Back Icon */}
          <button type="button" className={s.closeIcon} aria-label={t('closeAlt')}>
            <PaIconClose className={s.closeGlyph} />
          </button>
          {/* 占位 */}
          <div className={s.placeholder} />
        </div>

        {/* Loading Content - 居中显示波形动画和文字 */}
        <div className={s.loadingContent}>
          {/* 波形动画 */}
          <div className={s.waveformContainer}>
            <DynamicWaveform />
          </div>

          {/* 文字内容 */}
          <div className={s.textContent}>
            <p className={s.title}>{t('title')}</p>
            <p className={s.description}>{t('description')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

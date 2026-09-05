import React from 'react';
import styles from './voiceprint-intro/index.module.less';

const DECOR_SVG = '/assets/meeting-record/voiceprint-notice-card-decor.svg';

/** 仅「录制声纹」intro：底层主色 5% + 右侧整张 SVG 切图（Figma Frame 2147209746 / 2215:6894） */
export function VoiceprintQuoteCard({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.quoteCard}>
      <div className={styles.quoteCardFill} aria-hidden />
      <div className={styles.quoteCardDecor} aria-hidden>
        <img src={DECOR_SVG} alt="" className={styles.quoteCardDecorImg} />
      </div>
      <div className={styles.quoteCardInner}>{children}</div>
    </div>
  );
}

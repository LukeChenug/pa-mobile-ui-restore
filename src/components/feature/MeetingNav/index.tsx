import React from 'react';
import { PaIconClose, PaIconNavBack } from '@/components/ui/pa-icons';
import s from './index.module.less';

type MeetingNavTone = 'light' | 'dark';
type MeetingNavLeading = 'back' | 'close';

interface MeetingNavProps {
  backLabel: string;
  onBack: () => void;
  rightContent?: React.ReactNode;
  title?: React.ReactNode;
  leading?: MeetingNavLeading;
  tone?: MeetingNavTone;
  includeSafeArea?: boolean;
  topOffset?: number;
  /** 导航行底部留白（与 topOffset、buttonSize 合计为导航栏内容区高度） */
  bottomOffset?: number;
  buttonSize?: number;
  iconSize?: number;
  horizontalPadding?: string | number;
}

const MeetingNav: React.FC<MeetingNavProps> = ({
  backLabel,
  onBack,
  rightContent,
  title,
  leading = 'back',
  tone = 'light',
  includeSafeArea = true,
  topOffset = 14,
  bottomOffset = 0,
  buttonSize = 28,
  iconSize = 18,
  horizontalPadding = 'var(--space-elements-m)',
}) => {
  const style = {
    '--meeting-nav-safe-top': includeSafeArea ? 'var(--safe-area-inset-top, 0px)' : '0px',
    '--meeting-nav-top-offset': `${topOffset}px`,
    '--meeting-nav-bottom-offset': `${bottomOffset}px`,
    '--meeting-nav-button-size': `${buttonSize}px`,
    '--meeting-nav-icon-size': `${iconSize}px`,
    '--meeting-nav-padding-x': typeof horizontalPadding === 'number' ? `${horizontalPadding}px` : horizontalPadding,
  } as React.CSSProperties;

  const toneClassName = tone === 'dark' ? s.toneDark : s.toneLight;

  return (
    <div className={`${s.container} ${toneClassName}`} style={style}>
      <button type="button" className={s.backButton} onClick={onBack} aria-label={backLabel}>
        {leading === 'close' ? (
          <PaIconClose size={iconSize} style={{ color: 'var(--icon-primary)' }} aria-hidden />
        ) : (
          <PaIconNavBack size={iconSize} style={{ color: 'var(--icon-primary)' }} aria-hidden />
        )}
      </button>
      {title ? (
        typeof title === 'string' || typeof title === 'number' ? (
          <h1 className={s.title}>{title}</h1>
        ) : (
          <div className={s.title}>{title}</div>
        )
      ) : null}
      <div className={s.rightSlot}>{rightContent}</div>
    </div>
  );
};

export default MeetingNav;

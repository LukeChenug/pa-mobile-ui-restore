import React from 'react';
import { PaIconNavBack } from '@/components/ui/pa-icons';
import s from './index.module.less';

export interface IMobileSettingsTopBarProps {
  title?: React.ReactNode;
  className?: string;
  backAriaLabel?: string;
  onBack?: () => void;
}

const MobileSettingsTopBar: React.FC<IMobileSettingsTopBarProps> = ({
  title,
  className,
  backAriaLabel = 'Back',
  onBack,
}) => (
  <header className={`${s.topBar} ${className ?? ''}`}>
    <button type="button" className={s.backBtn} onClick={onBack} aria-label={backAriaLabel}>
      <PaIconNavBack className={s.backIcon} />
    </button>
    {title ? (
      <div className={s.titleWrap}>
        <span className={`cnHeadlineMsStrong ${s.title}`}>{title}</span>
      </div>
    ) : null}
  </header>
);

export default MobileSettingsTopBar;

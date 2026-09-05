import React from 'react';
import { PaIconNavBack } from '@/components/ui/pa-icons';
import s from './DeleteAccountHeader.module.less';

export interface IDeleteAccountHeaderProps {
  title: React.ReactNode;
  backAriaLabel: string;
  onBack?: () => void;
}

/** 删除账户顶栏：Figma 3040:13156 布局；返回为 PaIconNavBack（与 consent-back-icon 同几何）。 */
const DeleteAccountHeader: React.FC<IDeleteAccountHeaderProps> = ({ title, backAriaLabel, onBack }) => (
  <header className={s.wrap}>
    <div className={s.row}>
      <button type="button" className={s.backBtn} onClick={onBack} aria-label={backAriaLabel}>
        <PaIconNavBack className={s.backIcon} />
      </button>
      <div className={s.titleSlot}>
        <span className={`cnHeadlineMsStrong ${s.title}`}>{title}</span>
      </div>
    </div>
  </header>
);

export default DeleteAccountHeader;

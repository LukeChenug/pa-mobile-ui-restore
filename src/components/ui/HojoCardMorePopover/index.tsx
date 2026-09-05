import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { PaIconMore } from '@/components/ui/pa-icons';
import s from './index.module.less';

const OSS_PA_ICONS =
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons';

/** 与演示页「仅删除」、列表行一致 */
export const HOJO_CARD_MORE_DELETE_ICON_SRC = `${OSS_PA_ICONS}/icon-pa-delete.svg`;

/** 与 k04 知识库详情「更多」菜单同源（mask 资源，见 k04-knowledge-detail/index.module.less） */
export const HOJO_CARD_MORE_K04_CHANGE_ICON_SRC = `${OSS_PA_ICONS}/icon-pa-change-icon.svg`;
export const HOJO_CARD_MORE_K04_ARCHIVE_ICON_SRC = `${OSS_PA_ICONS}/pa-file-folder.svg`;
export const HOJO_CARD_MORE_K04_UPLOAD_ICON_SRC = `${OSS_PA_ICONS}/icon-pa-upload-fill.svg`;

export interface IHojoCardMorePopoverItemProps {
  /** 危险操作样式（如删除） */
  danger?: boolean;
  /** 左侧 24×24 图标区 */
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

/** 气泡内单行菜单项 */
export function HojoCardMorePopoverItem({
  danger,
  icon,
  children,
  onClick,
  className,
}: IHojoCardMorePopoverItemProps) {
  return (
    <button
      type="button"
      className={classNames(s.menuItem, danger && s.menuItemDanger, 'cnBodyM', className)}
      role="menuitem"
      onClick={onClick}
    >
      {icon ? <span className={s.menuItemIcon}>{icon}</span> : null}
      <span className={s.menuItemLabel}>{children}</span>
    </button>
  );
}

export interface IHojoCardMorePopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerAriaLabel: string;
  /** 覆盖默认的更多圆点按钮内容 */
  trigger?: React.ReactNode;
  moreIconSize?: number;
  /** 追加在触发按钮上，用于页面侧覆盖尺寸/悬停等（如列表行 `.cardPopoverTrigger`） */
  triggerClassName?: string;
  menuClassName?: string;
  wrapClassName?: string;
  children: React.ReactNode;
}

/** 仅含「删除」一项的气泡（与 hojo-card-more-popover 演示「仅删除」区块一致） */
export interface IHojoCardMorePopoverDeleteOnlyProps
  extends Pick<
    IHojoCardMorePopoverProps,
    'open' | 'onOpenChange' | 'triggerAriaLabel' | 'trigger' | 'moreIconSize' | 'triggerClassName' | 'menuClassName' | 'wrapClassName'
  > {
  deleteLabel: React.ReactNode;
  onDelete?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * 列表/卡片行右侧「更多」触发器 + 磨砂玻璃气泡菜单（受控）。
 * 点击外部关闭请在父级用 document 监听，与知识库列表行用法一致。
 */
export default function HojoCardMorePopover({
  open,
  onOpenChange,
  triggerAriaLabel,
  trigger,
  moreIconSize = 16,
  triggerClassName,
  menuClassName,
  wrapClassName,
  children,
}: IHojoCardMorePopoverProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [menuPosition, setMenuPosition] = useState<{ top: number; right: number } | null>(null);

  const updateMenuPosition = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const gapStr = getComputedStyle(document.documentElement).getPropertyValue('--space-elements-xxs').trim();
    const gap = parseFloat(gapStr) || 4;
    setMenuPosition({
      top: rect.bottom + gap,
      right: window.innerWidth - rect.right,
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) {
      setMenuPosition(null);
      return;
    }
    updateMenuPosition();
    const onScrollOrResize = () => updateMenuPosition();
    window.addEventListener('resize', onScrollOrResize);
    window.addEventListener('scroll', onScrollOrResize, true);
    return () => {
      window.removeEventListener('resize', onScrollOrResize);
      window.removeEventListener('scroll', onScrollOrResize, true);
    };
  }, [open, updateMenuPosition]);

  const menuNode =
    open && menuPosition && typeof document !== 'undefined' ? (
      <div
        className={classNames(s.menu, menuClassName)}
        role="menu"
        style={{ top: menuPosition.top, right: menuPosition.right }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    ) : null;

  return (
    <div ref={wrapRef} className={classNames(s.wrap, wrapClassName)}>
      <button
        type="button"
        className={classNames(s.trigger, !triggerClassName && s.triggerPadding, triggerClassName)}
        aria-label={triggerAriaLabel}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={(e) => {
          e.stopPropagation();
          onOpenChange(!open);
        }}
      >
        {trigger ?? <PaIconMore size={moreIconSize} className={s.triggerMoreIcon} />}
      </button>
      {menuNode && document.body ? createPortal(menuNode, document.body) : null}
    </div>
  );
}

export function HojoCardMorePopoverDeleteOnly({
  open,
  onOpenChange,
  triggerAriaLabel,
  trigger,
  moreIconSize = 16,
  menuClassName,
  wrapClassName,
  triggerClassName,
  deleteLabel,
  onDelete,
}: IHojoCardMorePopoverDeleteOnlyProps) {
  return (
    <HojoCardMorePopover
      open={open}
      onOpenChange={onOpenChange}
      triggerAriaLabel={triggerAriaLabel}
      trigger={trigger}
      moreIconSize={moreIconSize}
      triggerClassName={triggerClassName}
      menuClassName={menuClassName}
      wrapClassName={wrapClassName}
    >
      <HojoCardMorePopoverItem
        danger
        icon={<img src={HOJO_CARD_MORE_DELETE_ICON_SRC} alt="" width={24} height={24} />}
        onClick={(e) => {
          e.stopPropagation();
          onDelete?.(e);
        }}
      >
        {deleteLabel}
      </HojoCardMorePopoverItem>
    </HojoCardMorePopover>
  );
}

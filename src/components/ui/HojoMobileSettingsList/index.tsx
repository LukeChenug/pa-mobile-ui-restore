import React from 'react';
import { PaIconChevronRight } from '@/components/ui/pa-icons';
import HojoMobileSectionDivider from '@/components/ui/HojoMobileSectionDivider';
import HojoMobileSettingsSwitch from '@/components/ui/HojoMobileSettingsSwitch';
import s from './index.module.less';

export type THojoMobileSettingsRowDensity = 'default' | 'compact';

interface IHojoMobileSettingsListItemBase {
  id: string;
  title: React.ReactNode;
  titleSuffix?: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  density?: THojoMobileSettingsRowDensity;
  /** 覆盖标题排版类（默认由 density 决定 cnHeadlineMs / cnBodyMTight） */
  titleClassName?: string;
  onClick?: () => void;
}

/** 纯链接行：左侧无固定图标位；可选 leading 仅作拓展（一般为空） */
export interface IHojoMobileSettingsLinkItem extends IHojoMobileSettingsListItemBase {
  type: 'link';
  leading?: React.ReactNode;
  value?: React.ReactNode;
  showChevron?: boolean;
  /** 右侧辅助文案强调级别（默认 primary，与设置列表一致） */
  valueTone?: 'primary' | 'secondary';
}

/**
 * 左侧带 Icon 的链接行（设置列表中的一类固定形态，与设计稿「图标 + 标题 + 尾区」一致）
 */
export interface IHojoMobileSettingsIconLinkItem extends IHojoMobileSettingsListItemBase {
  type: 'icon-link';
  /** 左侧图标或复合图形节点（必填），建议 24×24 或与 .leading 槽位一致 */
  icon: React.ReactNode;
  value?: React.ReactNode;
  showChevron?: boolean;
  valueTone?: 'primary' | 'secondary';
}

export interface IHojoMobileSettingsSwitchItem extends IHojoMobileSettingsListItemBase {
  type: 'switch';
  checked: boolean;
  onToggle?: (checked: boolean) => void;
}

export interface IHojoMobileSettingsSingleSelectItem extends IHojoMobileSettingsListItemBase {
  type: 'single-select';
  checked: boolean;
}

export interface IHojoMobileSettingsMultiSelectItem extends IHojoMobileSettingsListItemBase {
  type: 'multi-select';
  checked: boolean;
}

export type THojoMobileSettingsListItem =
  | IHojoMobileSettingsLinkItem
  | IHojoMobileSettingsIconLinkItem
  | IHojoMobileSettingsSwitchItem
  | IHojoMobileSettingsSingleSelectItem
  | IHojoMobileSettingsMultiSelectItem;

export type THojoMobileSettingsListDividerVariant = 'default' | 'card';

export interface IHojoMobileSettingsListProps {
  items: THojoMobileSettingsListItem[];
  className?: string;
  rowClassName?: string;
  showDividers?: boolean;
  /**
   * default：与设计稿一致的 inset 细线（--divider-list）；
   * card：卡片内列表全宽底边线（个人中心等）
   */
  dividerVariant?: THojoMobileSettingsListDividerVariant;
  /** 行水平内边距；none 时仅保留竖直 padding，便于卡片已含左右留白 */
  rowPaddingX?: 'default' | 'none';
  /** 行垂直内边距；none 时由父级（如 HojoMobileCard）承担上下留白 */
  rowPaddingY?: 'default' | 'none';
}

const getTitleClassName = (density: THojoMobileSettingsRowDensity = 'default') => {
  return density === 'compact' ? 'cnBodyMTight' : 'cnHeadlineMs';
};

const resolveTitleClass = (item: THojoMobileSettingsListItem) =>
  item.titleClassName ?? getTitleClassName(item.density);

const HojoMobileSettingsList: React.FC<IHojoMobileSettingsListProps> = ({
  items,
  className,
  rowClassName,
  showDividers = true,
  dividerVariant = 'default',
  rowPaddingX = 'default',
  rowPaddingY = 'default',
}) => (
  <div className={`${s.root} ${className ?? ''}`} role="list">
    {items.map((item, index) => {
      const isInteractive = item.type !== 'switch' && Boolean(item.onClick);
      const mergedRowClassName = `${s.row} ${rowPaddingX === 'none' ? s.rowPaddingXNone : ''} ${
        rowPaddingY === 'none' ? s.rowPaddingYNone : ''
      } ${isInteractive ? s.rowInteractive : ''} ${item.disabled ? s.rowDisabled : ''} ${rowClassName ?? ''}`;

      const leftSlot = item.type === 'icon-link' ? item.icon : item.type === 'link' ? item.leading : null;

      const content = (
        <>
          <div className={s.rowStart}>
            {leftSlot ? <div className={s.leading}>{leftSlot}</div> : null}
            <div className={s.main}>
              <div className={s.titleLine}>
                <span className={`${resolveTitleClass(item)} ${s.title}`}>{item.title}</span>
                {item.titleSuffix ? <span className={s.titleSuffix}>{item.titleSuffix}</span> : null}
              </div>
              {item.description ? (
                <p className={`cnBodyS ${s.description}`}>{item.description}</p>
              ) : null}
            </div>
          </div>
          <div className={s.tail}>{renderTail(item)}</div>
        </>
      );

      const shouldShowDivider = showDividers && index < items.length - 1;
      const dividerLibVariant = dividerVariant === 'card' ? 'listCard' : 'listInset';

      return (
        <React.Fragment key={item.id}>
          <div role="listitem">
            {isInteractive ? (
              <button
                type="button"
                className={mergedRowClassName}
                disabled={item.disabled}
                onClick={() => {
                  if (item.disabled) return;
                  item.onClick?.();
                }}
              >
                {content}
              </button>
            ) : (
              <div className={mergedRowClassName}>{content}</div>
            )}
          </div>
          {shouldShowDivider ? <HojoMobileSectionDivider variant={dividerLibVariant} /> : null}
        </React.Fragment>
      );
    })}
  </div>
);

function renderLinkLikeTail(item: IHojoMobileSettingsLinkItem | IHojoMobileSettingsIconLinkItem) {
  return (
    <>
      {item.value == null ? null : (
        <span
          className={`${
            item.valueTone === 'secondary'
              ? `cnBodyL ${s.value} ${s.valueSecondary}`
              : `cnHeadlineMs ${s.value} ${s.valuePrimary}`
          }`}
        >
          {item.value}
        </span>
      )}
      {item.showChevron === false ? null : (
        <PaIconChevronRight size={16} className={s.chevron} />
      )}
    </>
  );
}

function renderTail(item: THojoMobileSettingsListItem) {
  switch (item.type) {
    case 'link':
    case 'icon-link':
      return renderLinkLikeTail(item);
    case 'switch':
      return <HojoMobileSettingsSwitch checked={item.checked} disabled={item.disabled} onChange={item.onToggle} />;
    case 'single-select':
      return <span className={`${s.singleMark} ${item.checked ? s.singleMarkChecked : ''}`} aria-hidden />;
    case 'multi-select':
      return <span className={`${s.multiMark} ${item.checked ? s.multiMarkChecked : ''}`} aria-hidden />;
    default:
      return null;
  }
}

export default HojoMobileSettingsList;

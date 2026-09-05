import React from 'react';
import { Popup } from 'antd-mobile';
import s from './index.module.less';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import { getOssUriPrefix } from '@/config';

interface IHojoPopupProps {
  visible: boolean;
  fullWidth?: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  type?: string;
  rightElement?: React.ReactNode;
  /** 右侧容器内联样式，用于覆盖默认宽度等 */
  rightStyle?: React.CSSProperties;
  className?: string;
  showHeader?: boolean;
  showButton?: boolean;
  bodyStyle?: React.CSSProperties;
  style?: React.CSSProperties;
  containerStyle?: React.CSSProperties;
  showScrollbar?: boolean;
  destroyOnClose?: boolean;
  theme?: 'light' | 'dark';
  getContainer?: HTMLElement | (() => HTMLElement | null) | null;
  /** 底部 sheet 按内容撑开高度，不在 contentWrapper 内滚动（需配合 getContainer + fullWidth） */
  sheetNaturalHeight?: boolean;
  /** 透传 antd-mobile Popup 遮罩样式（与默认半透明合并） */
  maskStyle?: React.CSSProperties;
  /** 是否显示半透明蒙层，默认 true */
  mask?: boolean;
  /** 头部关闭按钮位置，默认右侧 */
  closePosition?: 'left' | 'right';
  /** 仅替换右上角浮动关闭按钮内的内容（不传则仍为默认 X / back） */
  closeButtonIcon?: React.ReactNode;
  /** 若提供，则替代右上角浮动关闭按钮的 onClick（仍用于关闭弹层等自定义逻辑） */
  onCloseButtonClick?: () => void;
  /** 弹层关闭动画结束后回调（透传 antd-mobile Popup） */
  afterClose?: () => void;
  /** 合并到圆形关闭按钮根节点（含 showHeader 与 showButton 两处） */
  closeButtonClassName?: string;
}

const HojoPopup: React.FC<IHojoPopupProps> = ({
  visible,
  fullWidth = false,
  onClose,
  children,
  title = '',
  subtitle = '',
  type = 'close',
  rightElement,
  rightStyle,
  className = '',
  showHeader = true,
  showButton = false,
  containerStyle,
  showScrollbar = false,
  destroyOnClose = false,
  theme = 'light',
  getContainer,
  sheetNaturalHeight = false,
  maskStyle,
  mask = true,
  closePosition = 'right',
  closeButtonIcon,
  onCloseButtonClick,
  afterClose,
  closeButtonClassName,
  ...rest
}) => {
  const mountFitsParent = getContainer !== undefined && getContainer !== null;
  const isCloseLeft = closePosition === 'left';

  const headerCloseBtn = (
    <div
      className={[s.closeBtn, closeButtonClassName].filter(Boolean).join(' ')}
      onClick={onClose}
    >
      {type === 'close' ? (
        <HojoRemoteSvgIcon
          url={`${getOssUriPrefix()}/assets/global-img/pa/translate/black-close.svg`}
          style={{ fontSize: 12 }}
        />
      ) : (
        <HojoRemoteSvgIcon
          url={`${getOssUriPrefix()}/assets/global-img/pa/translate/backBtn.svg`}
          style={{ fontSize: 19, paddingLeft: 4 }}
        />
      )}
    </div>
  );

  return (
    <Popup
      visible={visible}
      onClose={onClose}
      onMaskClick={onClose}
      afterClose={afterClose}
      destroyOnClose={destroyOnClose}
      getContainer={getContainer as any}
      bodyClassName={`${s.outContainer} ${fullWidth ? s.fullWidth : ''} ${mountFitsParent ? s.fitContainer : ''} ${sheetNaturalHeight ? s.sheetNaturalHeight : ''} ${className}`}
      mask={mask}
      maskStyle={{
        background: 'rgba(0, 0, 0, 0.3)',
        ...maskStyle,
      }}
      className={`${mountFitsParent ? s.hojoInnerPopup : ''} ${className}`}
      {...rest}
    >
      <div
        className={`${s.customerPopupContainer} ${theme === 'dark' ? s.dark : ''}`}
        style={{
          ...(fullWidth && !mountFitsParent ? { height: '95vh' } : {}),
          ...(fullWidth && mountFitsParent
            ? { height: '100%', maxHeight: '100%', boxSizing: 'border-box' as const }
            : {}),
          ...containerStyle,
        }}
      >
        {showHeader && (
          <div className={s.header}>
            {isCloseLeft ? (
              <>
                {headerCloseBtn}
                <div className={`${s.titleBox}`}>
                  <div className={`${s.title} cnDisplayXxxsStrong`}>{title}</div>
                  <div className={`${s.subtitle} cnBodyS`}>{subtitle}</div>
                </div>
                <div className={s.rightActions} style={rightStyle}>
                  {rightElement || null}
                  {rightElement ? null : <div className={s.leftPlaceholder} aria-hidden />}
                </div>
              </>
            ) : (
              <>
                <div className={s.leftPlaceholder} />
                <div className={`${s.titleBox}`}>
                  <div className={`${s.title} cnDisplayXxxsStrong`}>{title}</div>
                  <div className={`${s.subtitle} cnBodyS`}>{subtitle}</div>
                </div>
                <div className={s.rightActions} style={rightStyle}>
                  {rightElement || null}
                  {headerCloseBtn}
                </div>
              </>
            )}
          </div>
        )}
        {showButton && (
          <div
            className={[s.closeBtn, s.absPostion, isCloseLeft && s.absPostionLeft, closeButtonClassName]
              .filter(Boolean)
              .join(' ')}
            onClick={onCloseButtonClick ?? onClose}
          >
            {closeButtonIcon != null ? (
              closeButtonIcon
            ) : type === 'close' ? (
              <HojoRemoteSvgIcon
                url={`${getOssUriPrefix()}/assets/global-img/pa/translate/black-close.svg`}
                style={{ fontSize: 12 }}
              />
            ) : (
              <HojoRemoteSvgIcon
                url={`${getOssUriPrefix()}/assets/global-img/pa/translate/backBtn.svg`}
                style={{ fontSize: 12 }}
              />
            )}
          </div>
        )}
        <div
          className={`${s.contentWrapper} ${showScrollbar ? '' : s.hideScrollbar} ${theme === 'dark' ? s.dark : ''}`}
        >
          {children}
        </div>
      </div>
    </Popup>
  );
};

export default HojoPopup;

import React, { useMemo } from 'react';
import { Modal, type ModalFuncProps, type ModalProps } from 'antd';
import HojoButton from '@/components/ui/HojoButton';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import s from './index.module.less';

const CLOSE_ICON_URL = '/assets/pa/icon/system/system-close-outline.svg';

export type THojoModalSize = 'small' | 'medium' | 'large';

const MODAL_SIZE_WIDTH: Record<THojoModalSize, number> = {
  small: 400,
  medium: 600,
  large: 800,
};

const MODAL_TITLE_CLASS = {
  small: 'cnHeadlineCustom',
  default: 'cnHeadlineSStrong',
  static: 'cnHeadlineMsStrong',
} as const;

type TModalTitleVariant = keyof typeof MODAL_TITLE_CLASS;

function resolveModalVariant(size: THojoModalSize = 'medium', width?: ModalProps['width']): 'small' | 'default' {
  const resolvedWidth = width ?? MODAL_SIZE_WIDTH[size];
  const numericWidth = typeof resolvedWidth === 'number' ? resolvedWidth : Number.parseInt(String(resolvedWidth), 10);
  return numericWidth === MODAL_SIZE_WIDTH.small ? 'small' : 'default';
}

export interface IHojoModalProps extends ModalProps {
  /** 预设宽度：Small 400 / Medium 600 / Large 800（PC 适配规则） */
  size?: THojoModalSize;
  /** 挂载到局部容器时，遮罩与弹层限定在容器内（如图标库预览） */
  fitContainer?: boolean;
}

const DEFAULT_MASK_STYLE: React.CSSProperties = {
  backgroundColor: 'rgba(0, 0, 0, 0.3)',
};

const HIDDEN_ANT_BTN_STYLE: React.CSSProperties = { display: 'none' };

function buildClassName(...parts: Array<string | false | undefined | null>) {
  return parts.filter(Boolean).join(' ');
}

function normalizeTitle(title: React.ReactNode, variant: TModalTitleVariant = 'default'): React.ReactNode {
  if (title == null) return title;

  const titleClass = MODAL_TITLE_CLASS[variant];

  if (React.isValidElement<{ className?: string }>(title)) {
    return React.cloneElement(title, {
      className: buildClassName(titleClass, title.props.className),
    });
  }

  return <span className={titleClass}>{title}</span>;
}

function renderCloseIcon() {
  return (
    <span className={s.closeIcon} aria-hidden>
      <HojoRemoteSvgIcon
        url={CLOSE_ICON_URL}
        color="var(--icon-primary)"
        style={{ fontSize: 'var(--size-icon-xs)' }}
      />
    </span>
  );
}

type TModalFooterContext = Pick<
  ModalProps,
  | 'footer'
  | 'okText'
  | 'cancelText'
  | 'onOk'
  | 'onCancel'
  | 'confirmLoading'
  | 'okButtonProps'
  | 'cancelButtonProps'
> & {
  okCancel?: boolean;
};

type TFooterButtonProps = Pick<
  TModalFooterContext,
  'okText' | 'cancelText' | 'onOk' | 'onCancel' | 'confirmLoading' | 'okButtonProps' | 'cancelButtonProps'
> & {
  showCancel?: boolean;
};

function HojoModalFooter({
  okText = '确定',
  cancelText = '取消',
  onOk,
  onCancel,
  confirmLoading,
  okButtonProps,
  cancelButtonProps,
  showCancel = true,
}: TFooterButtonProps) {
  const {
    onClick: okExtraClick,
    disabled: okDisabled,
    className: okClassName,
    style: okStyle,
  } = okButtonProps ?? {};
  const {
    onClick: cancelExtraClick,
    disabled: cancelDisabled,
    className: cancelClassName,
    style: cancelStyle,
  } = cancelButtonProps ?? {};

  const handleOk = async (event: React.MouseEvent<HTMLButtonElement>) => {
    okExtraClick?.(event);
    if (event.defaultPrevented) return;
    await onOk?.(event);
  };

  const handleCancel = (event: React.MouseEvent<HTMLButtonElement>) => {
    cancelExtraClick?.(event);
    if (event.defaultPrevented) return;
    onCancel?.(event);
  };

  return (
    <div className={s.footerActions}>
      {showCancel ? (
        <HojoButton
          variant="white"
          size="large"
          disabled={cancelDisabled}
          className={buildClassName(s.footerBtn, cancelClassName)}
          style={cancelStyle}
          onClick={handleCancel}
        >
          {cancelText}
        </HojoButton>
      ) : null}
      <HojoButton
        size="large"
        disabled={okDisabled || confirmLoading}
        className={buildClassName(s.footerBtn, okClassName)}
        style={okStyle}
        onClick={handleOk}
      >
        {okText}
      </HojoButton>
    </div>
  );
}

function shouldShowDefaultFooter(props: TModalFooterContext) {
  if (props.footer === null) return false;
  if (props.footer !== undefined) return false;
  return Boolean(props.onOk || props.onCancel || props.okText || props.cancelText);
}

function shouldShowCancelButton(props: TModalFooterContext) {
  if (props.cancelButtonProps?.style?.display === 'none') return false;
  if (props.okCancel === false) return false;
  return true;
}

function buildDefaultFooter(props: TModalFooterContext) {
  return (
    <HojoModalFooter
      okText={props.okText}
      cancelText={props.cancelText}
      onOk={props.onOk}
      onCancel={props.onCancel}
      confirmLoading={props.confirmLoading}
      okButtonProps={props.okButtonProps}
      cancelButtonProps={props.cancelButtonProps}
      showCancel={shouldShowCancelButton(props)}
    />
  );
}

function mergeModalFuncProps(props: ModalFuncProps & { size?: THojoModalSize }): ModalFuncProps {
  const {
    className,
    classNames,
    centered,
    maskStyle,
    footer,
    okButtonProps,
    cancelButtonProps,
    title,
    width,
    size,
    ...rest
  } = props;
  const useDefaultFooter = shouldShowDefaultFooter(props);

  return {
    centered: centered ?? true,
    maskStyle: { ...DEFAULT_MASK_STYLE, ...maskStyle },
    className: buildClassName(s.hojoModal, s.sizeSmall, s.staticModal, className),
    classNames,
    title: normalizeTitle(title, 'static'),
    width: width ?? (size ? MODAL_SIZE_WIDTH[size] : undefined),
    footer: useDefaultFooter ? buildDefaultFooter(props) : footer,
    okButtonProps: useDefaultFooter
      ? { ...okButtonProps, style: { ...okButtonProps?.style, ...HIDDEN_ANT_BTN_STYLE } }
      : okButtonProps,
    cancelButtonProps: useDefaultFooter
      ? { ...cancelButtonProps, style: { ...cancelButtonProps?.style, ...HIDDEN_ANT_BTN_STYLE } }
      : cancelButtonProps,
    ...rest,
  };
}

type TStaticModalInstance = ReturnType<typeof Modal.confirm>;

function createStaticModalMethod(
  method: (props: ModalFuncProps) => TStaticModalInstance,
) {
  return (props: ModalFuncProps & { size?: THojoModalSize }) => {
    const { onCancel, onOk, ...rest } = props;
    let instance: TStaticModalInstance;

    instance = method(
      mergeModalFuncProps({
        ...rest,
        onCancel: (event) => {
          onCancel?.(event);
          instance.destroy();
        },
        onOk: async (event) => {
          if (onOk) {
            const result = await onOk(event);
            if (result === false) return;
          }
          instance.destroy();
        },
      }),
    );

    return instance;
  };
}

const HojoModal: React.FC<IHojoModalProps> & {
  confirm: typeof Modal.confirm;
  info: typeof Modal.info;
  success: typeof Modal.success;
  error: typeof Modal.error;
  warning: typeof Modal.warning;
  destroyAll: typeof Modal.destroyAll;
  useModal: typeof Modal.useModal;
  Footer: typeof HojoModalFooter;
} = ({
  size = 'medium',
  fitContainer = false,
  centered = true,
  width,
  className,
  classNames,
  rootClassName,
  closeIcon,
  maskStyle,
  styles,
  footer,
  okButtonProps,
  cancelButtonProps,
  okText,
  cancelText,
  onOk,
  onCancel,
  confirmLoading,
  title,
  ...rest
}) => {
  const resolvedWidth = width ?? MODAL_SIZE_WIDTH[size];
  const variant = resolveModalVariant(size, resolvedWidth);
  const modalProps = { footer, okButtonProps, cancelButtonProps, okText, cancelText, onOk, onCancel, confirmLoading };
  const useDefaultFooter = shouldShowDefaultFooter(modalProps);

  const mergedStyles = useMemo<ModalProps['styles']>(
    () => ({
      mask: { ...DEFAULT_MASK_STYLE, ...styles?.mask },
      ...styles,
    }),
    [styles],
  );

  return (
    <Modal
      centered={centered}
      width={resolvedWidth}
      className={buildClassName(s.hojoModal, variant === 'small' && s.sizeSmall, className)}
      rootClassName={buildClassName(s.hojoModalRoot, fitContainer && s.fitContainer, rootClassName)}
      classNames={classNames}
      title={normalizeTitle(title, variant)}
      closeIcon={closeIcon ?? renderCloseIcon()}
      maskStyle={{ ...DEFAULT_MASK_STYLE, ...maskStyle }}
      styles={mergedStyles}
      footer={useDefaultFooter ? buildDefaultFooter(modalProps) : footer}
      okButtonProps={
        useDefaultFooter
          ? { ...okButtonProps, style: { ...okButtonProps?.style, ...HIDDEN_ANT_BTN_STYLE } }
          : okButtonProps
      }
      cancelButtonProps={
        useDefaultFooter
          ? { ...cancelButtonProps, style: { ...cancelButtonProps?.style, ...HIDDEN_ANT_BTN_STYLE } }
          : cancelButtonProps
      }
      okText={okText}
      cancelText={cancelText}
      onOk={onOk}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      {...rest}
    />
  );
};

HojoModal.confirm = createStaticModalMethod(Modal.confirm);
HojoModal.info = (props) =>
  createStaticModalMethod(Modal.info)({ ...props, okCancel: false });
HojoModal.success = createStaticModalMethod(Modal.success);
HojoModal.error = createStaticModalMethod(Modal.error);
HojoModal.warning = createStaticModalMethod(Modal.warning);
HojoModal.destroyAll = Modal.destroyAll;
HojoModal.useModal = Modal.useModal;
HojoModal.Footer = HojoModalFooter;

export default HojoModal;

import React, { useEffect, useState } from 'react';
import { createRoot, Root } from 'react-dom/client';
import s from './index.module.less';

interface IHojoToastContentProps {
  content: React.ReactNode;
  bottom?: number;
  top?: number;
  duration?: number;
  visible: boolean;
  position?: 'top' | 'bottom';
  onClose?: () => void;
}

const ToastContent: React.FC<IHojoToastContentProps> = ({
  content,
  bottom = 20,
  top,
  duration = 2000,
  visible,
  position = 'bottom',
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    let showTimer: NodeJS.Timeout | null = null;
    let hideTimer: NodeJS.Timeout | null = null;
    let closeTimer: NodeJS.Timeout | null = null;

    if (visible) {
      setShouldRender(true);
      showTimer = setTimeout(() => {
        setIsVisible(true);
      }, 10);

      if (duration > 0) {
        hideTimer = setTimeout(() => {
          setIsVisible(false);
          closeTimer = setTimeout(() => {
            setShouldRender(false);
            if (onClose) {
              onClose();
            }
          }, 300);
        }, duration);
      }
    } else {
      setIsVisible(false);
      closeTimer = setTimeout(() => {
        setShouldRender(false);
      }, 300);
    }

    // 清理函数：组件卸载或依赖变化时清除所有定时器
    return () => {
      if (showTimer) clearTimeout(showTimer);
      if (hideTimer) clearTimeout(hideTimer);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, [visible, duration, onClose]);

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      className={`${s.customToast} ${position === 'top' ? s.topPosition : s.bottomPosition} ${isVisible ? s.visible : ''}`}
      style={{
        ...(position === 'top' ? { top: `${top ?? 50}px` } : { bottom: `${bottom}px` }),
      }}
    >
      <div className={s.customToastMain}>{content}</div>
    </div>
  );
};

interface IHojoToastShowOptions {
  content: React.ReactNode;
  bottom?: number;
  top?: number;
  duration?: number;
  position?: 'top' | 'bottom'; // 显示位置，默认 'bottom'
  container?: HTMLElement | string; // 父容器元素或选择器
}

let toastRoot: Root | null = null;
let toastContainer: HTMLElement | null = null;
let currentToastId = 0;
let clearTimeoutId: NodeJS.Timeout | null = null; // 保存清理动画的定时器

const HojoToast = {
  show: (options: IHojoToastShowOptions): { close: () => void } => {
    const { content, bottom = 20, top, duration = 2000, position = 'bottom', container } = options;

    // 关闭之前的 Toast（立即关闭，不等待动画）
    HojoToast.clear(true);

    // 获取容器元素
    let targetContainer: HTMLElement;
    if (typeof container === 'string') {
      // 如果是选择器字符串
      const element = document.querySelector(container);
      if (!element) {
        console.error(`HojoToast: 找不到容器元素 "${container}"`);
        return { close: () => {} };
      }
      targetContainer = element as HTMLElement;
    } else if (container instanceof HTMLElement) {
      // 如果是 DOM 元素
      targetContainer = container;
    } else {
      // 默认使用 body
      targetContainer = document.body;
    }

    // 确保容器有 position: relative
    const originalPosition = window.getComputedStyle(targetContainer).position;
    if (originalPosition === 'static') {
      targetContainer.style.position = 'relative';
    }

    // 创建 Toast 容器
    toastContainer = document.createElement('div');
    toastContainer.className = s.toastWrapper;
    targetContainer.appendChild(toastContainer);

    // 创建 React Root
    toastRoot = createRoot(toastContainer);
    const toastId = ++currentToastId;

    // 渲染 Toast
    toastRoot.render(
      <ToastContent
        content={content}
        bottom={bottom}
        top={top}
        duration={duration}
        position={position}
        visible
        onClose={() => {
          // 确保只关闭当前的 Toast
          if (toastId === currentToastId) {
            HojoToast.clear();
          }
        }}
      />,
    );

    // 返回关闭函数
    return {
      close: () => {
        if (toastId === currentToastId) {
          HojoToast.clear();
        }
      },
    };
  },

  clear: (immediate: boolean = false) => {
    // 清除之前的清理定时器
    if (clearTimeoutId) {
      clearTimeout(clearTimeoutId);
      clearTimeoutId = null;
    }

    if (toastRoot && toastContainer) {
      if (immediate) {
        // 立即关闭：直接卸载并移除，不等待动画
        if (toastRoot) {
          toastRoot.unmount();
          toastRoot = null;
        }
        if (toastContainer && toastContainer.parentNode) {
          toastContainer.parentNode.removeChild(toastContainer);
          toastContainer = null;
        }
      } else {
        // 正常关闭：先隐藏，等待动画完成后再移除
        if (toastContainer.firstChild) {
          const toastElement = toastContainer.firstChild as HTMLElement;
          toastElement.classList.remove(s.visible);
        }

        // 等待动画完成后再移除
        clearTimeoutId = setTimeout(() => {
          if (toastRoot) {
            toastRoot.unmount();
            toastRoot = null;
          }
          if (toastContainer && toastContainer.parentNode) {
            toastContainer.parentNode.removeChild(toastContainer);
            toastContainer = null;
          }
          clearTimeoutId = null;
        }, 300);
      }
    }
  },
};

export default HojoToast;

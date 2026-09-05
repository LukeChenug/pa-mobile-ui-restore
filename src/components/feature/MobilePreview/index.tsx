import React, { ReactNode, useState } from 'react';
import HomeIndicator from '@/components/feature/HomeIndicator';
import StatusBar from '@/components/feature/StatusBar';
import { WorkbenchPopupMountContext } from './workbench-popup-mount-context';
import styles from './index.module.less';

export type TMobilePreviewDisplayMode = 'framed' | 'fullscreen';

interface IMobilePreviewProps {
  children: ReactNode;
  title?: string;
  url?: string;
  width?: number; // 预览框宽度，默认 402px
  height?: number; // 预览框高度，默认 874px
  allowScroll?: boolean; // 是否允许滚动，默认 true
  /** 1440 等桌面尺寸下固定框高，由预览框内 devicePageMount 纵向滚动（UI 组件库演示页） */
  desktopFixedInnerScroll?: boolean;
  contentBackground?: string;
  /** 与 StatusBar 一致：light=浅色页深色字，dark=深色页浅色字 */
  statusBarTheme?: 'light' | 'dark';
  /**
   * framed：工作台内固定设备框 + 模拟状态栏/Home 指示条；
   * fullscreen：占满视口，用于手机浏览器真机预览（不叠假状态栏）
   */
  displayMode?: TMobilePreviewDisplayMode;
}

const MobilePreview: React.FC<IMobilePreviewProps> = ({
  children,
  title,
  url,
  width = 402,
  height = 874,
  allowScroll = true,
  desktopFixedInnerScroll = false,
  contentBackground,
  statusBarTheme = 'light',
  displayMode = 'framed',
}) => {
  const [workbenchPopupMount, setWorkbenchPopupMount] = useState<HTMLDivElement | null>(null);
  const isFullscreen = displayMode === 'fullscreen';
  const isDesktopSize = width >= 900;
  const showChrome = !isFullscreen && !isDesktopSize;
  /** 桌面尺寸 + allowScroll：框随内容增高，由工作台 previewStage 滚动 */
  const isDesktopGrowFrame = isDesktopSize && allowScroll && !isFullscreen;
  /** 桌面尺寸 + 固定框高：在预览框内滚动（UI 组件库 1440×900 等） */
  const isDesktopFixedFrameScroll =
    isDesktopSize && desktopFixedInnerScroll && !isFullscreen;

  return (
    <div className={`${styles.previewContainer} ${isFullscreen ? styles.previewContainerFullscreen : ''}`}>
      <div
        className={`${styles.deviceFrame} ${isFullscreen ? styles.deviceFrameFullscreen : ''} ${
          isDesktopGrowFrame ? styles.deviceFrameDesktopGrow : ''
        }`}
        style={
          isFullscreen
            ? undefined
            : isDesktopGrowFrame
              ? { width: `${width}px`, minHeight: `${height}px`, height: 'auto' }
              : { width: `${width}px`, height: `${height}px` }
        }
      >
        {showChrome && <StatusBar theme={statusBarTheme} />}
        <WorkbenchPopupMountContext.Provider value={workbenchPopupMount}>
          <div
            className={`${styles.deviceContent} ${isFullscreen ? styles.deviceContentFullscreen : ''}`}
            style={contentBackground ? { background: contentBackground } : undefined}
          >
            {/*
             * 弹层挂载点必须在页面内容之前挂载：ref 先于 Outlet 内页面，避免
             * getContainer 从 pageRoot 再切到 workbench 节点导致 Portal 重挂、刷新卡顿。
             * 绝对定位 + z-index 仍叠在内容之上（见 .devicePopupMount）。
             */}
            <div ref={setWorkbenchPopupMount} className={styles.devicePopupMount} />
            <div
              className={`${styles.devicePageMount} ${
                isDesktopFixedFrameScroll
                  ? styles.devicePageMountDesktopFixedScroll
                  : !allowScroll
                    ? styles.devicePageMountNoScroll
                    : isDesktopGrowFrame
                      ? styles.devicePageMountDesktopGrow
                      : isFullscreen
                        ? styles.devicePageMountFullscreenDoc
                        : styles.devicePageMountScroll
              }`}
            >
              {children}
            </div>
          </div>
        </WorkbenchPopupMountContext.Provider>
        {showChrome && <HomeIndicator theme="dark" />}
      </div>

      {/* 预览信息 */}
      {(title || url) && (
        <div className={styles.previewInfo}>
          {title && <div className={styles.previewTitle}>{title}</div>}
          {url && (
            <div className={styles.previewUrl}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {url}
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MobilePreview;
export { useWorkbenchPopupMount } from './workbench-popup-mount-context';

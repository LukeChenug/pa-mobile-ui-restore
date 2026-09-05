import { createContext, useContext } from 'react';

/**
 * 工作台 MobilePreview 内专用：弹层挂到此节点可铺满「预览内容区」可视矩形，
 * 避免 getContainer 挂在页面根上时被 deviceContent overflow 或与撑高内容一起被裁切。
 */
export const WorkbenchPopupMountContext = createContext<HTMLDivElement | null>(null);

export function useWorkbenchPopupMount(): HTMLDivElement | null {
  return useContext(WorkbenchPopupMountContext);
}

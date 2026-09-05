import type { CSSProperties } from 'react';

/** 工作台预览内 bottom sheet：高度随内容，不超过挂载容器（与 HojoPopup sheetNaturalHeight 配套） */
export function voiceprintPopupSheetContainerStyle(): CSSProperties {
  return {
    boxSizing: 'border-box',
    height: 'auto',
    maxHeight: '100%',
  };
}

/** 别名：播放速度 / 上传解析 / 声纹提醒等页与录制声纹同一套挂载逻辑 */
export const workbenchSheetPopupContainerStyle = voiceprintPopupSheetContainerStyle;

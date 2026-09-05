/**
 * UI 组件库（/ui-component/*）工作台预览策略 — 独立模块
 *
 * 与业务 vibe 页、桌面页的预览逻辑分离，避免改页面预览时误伤组件库。
 * 调整组件库预览框（尺寸 / 滚动 / 居中等）只改本文件，不要改 layout.tsx 里的 if 分支。
 */

export type PreviewSize = { key: string; width: number; height: number };

/** 组件库唯一允许的预览尺寸 */
export const UI_COMPONENT_PREVIEW_SIZE: PreviewSize = {
  key: '1440x900',
  width: 1440,
  height: 900,
};

export const UI_COMPONENT_PREVIEW_SIZE_KEY = UI_COMPONENT_PREVIEW_SIZE.key;

export function isUiComponentCategory(category: string): category is 'ui-component' {
  return category === 'ui-component';
}

/** 进入组件库路由时强制使用的尺寸（忽略其他分类遗留的 402 等） */
export function getUiComponentPreviewSize(): PreviewSize {
  return UI_COMPONENT_PREVIEW_SIZE;
}

/** Preview Size 下拉：当前尺寸 + 禁止切换提示项 */
export function getUiComponentPreviewSizeSelectOptions(): Array<{
  value: string;
  label: string;
  disabled?: boolean;
}> {
  return [
    {
      value: UI_COMPONENT_PREVIEW_SIZE.key,
      label: `${UI_COMPONENT_PREVIEW_SIZE.width} x ${UI_COMPONENT_PREVIEW_SIZE.height}`,
    },
    {
      value: '__ui-component-size-locked__',
      label: '禁止切换尺寸',
      disabled: true,
    },
  ];
}

export const UI_COMPONENT_PREVIEW_SIZE_HINT =
  'UI 组件库固定 1440 × 900 预览，不支持切换尺寸。';

/** 固定 900px 框高，长内容在框内滚动 */
export function getUiComponentMobilePreviewProps() {
  return {
    allowScroll: false,
    desktopFixedInnerScroll: true,
  } as const;
}

/** 是否使用组件库专用居中布局（previewStageUiComponentDesktop） */
export function useUiComponentCenteredStage(_category: string): boolean {
  return isUiComponentCategory(_category);
}

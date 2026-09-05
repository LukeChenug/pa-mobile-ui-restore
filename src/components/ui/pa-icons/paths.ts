/**
 * public/assets 下 SVG 清单（图标库展示用，已按业务人工筛选，非目录全量）。
 * 会议模块见 ./meeting-icon-paths.ts；其他域新增图标时请按需追加本数组。
 * 图标库「系统 / 业务」由页面拉取 SVG 后按 ./icon-library-tiers.ts 解析；个别资源见该文件内 ICON_LIBRARY_TIER_OVERRIDES。
 * 全量扫描参考: find public/assets -name '*.svg' | sed 's#.*public/assets/##' | sort
 *
 * 个人中心菜单 9 项已为 PaIcon* 组件，不在此数组重复列入；静态文件仍可在 public/assets/my/ 保留供导出对照。
 * 智能体中心四卡（业务图标，渐变/纹理 SVG）：列入本数组供图标库「业务」区展示；页面实现可用 PaIconAgent* 组件（封装同路径）。
 * 翻译智能体品牌与模式标（业务）：`PaIconTranslationAgentBrand32`、`PaIconTranslationModeSimultaneous28`、`PaIconTranslationModeFaceToFace28`；本清单列入对应 `main/translation-agent-home/*.svg`。
 * 关闭：PaIconClose（system-close.svg）；本清单不再列其对应 /assets，以免与图标库组件区重复。
 * 返回：PaIconNavBack（对齐 consent-back-icon / icon-nav-back-24px）；本清单不再列二者以免重复。
 * 音量动效：Lottie `pa/motion/motion-volume-wave.json`（图标库 **Motion** 区）；静态 SVG `global-img/pa/icon-volume-high-24.svg`；本清单不列入二者。
 * 更多：PaIconMore（对齐 my/more-24px）；与 meeting-record/more-icon.svg 不重复列入。
 * 编辑资料换头像：PaIconCameraFilled（对齐 my/edit-profile/camera-change-12.svg）；本清单不再列入。
 * 右向列表箭头：PaIconChevronRight（对齐 my/icon-nav-forward-16px）；本清单不再列入。
 * 设置六边形：PaIconSettings（对齐 my/icon-setting-24px）；推荐标：PaIconRecommendTag（对齐 my/icon-recommend-tag-16px）；本清单不再列入以免与 pilot 重复。
 * 日程 Tab：PaIconScheduleChevrons16（`focus/02-日程Tab/Component.svg`）、PaIconScheduleAddAttachment16（`…/Frame 2147209353.svg`）；本清单不再列入。
 * 会议系统 SVG（原图标库「系统」8 项）：见 `meeting-icon-paths.ts` 头注释与 `system/PaIconAgreementCheck` 等；本清单与会议数组中对应路径已移除以免与 pilot 重复。
 * 状态插画（空状态，尺寸大于一般图标）：图标库页「状态插画」二列专区维护；本清单不再列入 `empty/record-no-transcript-80.svg`、`my/empty-84px.svg`。
 */
import { MEETING_ICON_ASSET_PATHS } from './meeting-icon-paths';

const NON_MEETING_ICON_PATHS: readonly string[] = [
  'agent-center/casual-note.svg',
  'agent-center/email-compose.svg',
  'agent-center/meeting-record.svg',
  'agent-center/translate.svg',
  'focus/focus-docs.svg',
  'focus/icon-ai-14px.svg',
  'focus/icon-meeting-60px.svg',
  'focus/knowledge-icon.svg',
  'main/translation-agent-home/lang-chevron-12.svg',
  'main/translation-agent-home/lang-direction-arrow-24.svg',
  'main/translation-agent-home/lang-swap-16.svg',
  'main/translation-agent-home/mode-face-to-face-28.svg',
  'main/translation-agent-home/mode-simultaneous-28.svg',
  'main/translation-agent-home/title-icon-32.svg',
  'my/coffee-32px.svg',
  'my/coffee-36px.svg',
  'my/commute-32px.svg',
  'my/icon-ai-14px.svg',
  'my/icon-space-24px.svg',
  'my/logo-netease.svg',
  'my/personal-center-footer-mark.svg',
  'my/personal-center-icon-storage-cloud.svg',
];

export const PA_ICON_ASSET_PATHS: readonly string[] = [...NON_MEETING_ICON_PATHS, ...MEETING_ICON_ASSET_PATHS];

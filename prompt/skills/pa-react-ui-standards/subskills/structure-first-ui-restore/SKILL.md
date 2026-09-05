---
name: structure-first-ui-restore
description: 面向“交互稿还原 UI”任务的子技能。用于把设计稿的信息结构落地为页面，不做像素级视觉重绘；优先复用现有组件与页面模板，先规划确认再执行，并补齐路由与六语 i18n。
---

# 交互稿结构还原（子技能）

用于「交互稿还原 UI」类型任务，不限定稿源（Figma/图片/文字稿均可）。

## 触发条件

满足任一条件即触发：

- 用户要求“还原交互稿 / 设计稿实现 / 按稿落地页面”。
- 任务重点是信息层级、分组、列表类型、交互关系，而非视觉重绘。
- 用户明确要求“先规划再执行”。

## 目标边界

- 只对齐：信息结构、页面流、交互类型（link/switch/single-select/multi-select）。
- 不改动：现有视觉规范、全局 token 体系、字体/圆角/间距基线。
- 仅当现有组件无法表达结构时，提出“最小新增组件”方案并等待确认。

## 页面壳（与 Figma/HTML 一致）

落地为可预览页面时，还须遵守主技能 **`pa-react-ui-standards`** 中 **「从 Figma / HTML 生成页面（硬约束）」** 及仓库 **`prompt/PA规范.md`** 同名章节：**整页滚动由外层/body、禁止页面根 `overflow: hidden`、`HojoHeader` 为主容器第二层且无额外包裹、StatusBar/HomeIndicator 仅预览层且除 `previewStatusBarTheme` 外不改**；**所有页面**主容器 **`padding-bottom: var(--safe-area-inset-bottom)`**，**无 `HojoHeader`** 时 **`padding-top: var(--safe-area-inset-top)`**。

若交互稿包含 HTML 内置弹层（overlay/sheet/modal），迁移后只保留 `HojoPopup`：优先单实例 + 状态切换内容，关闭统一走 `onClose`，去掉旧 overlay 显隐与 `translateY/transition` 动画逻辑，避免与组件自带动画和 mask 关闭冲突。

## 复用范围与优先级

按以下顺序复用，不可跳级：

1. **业务复用组件（L1）**
   - `src/components/feature/MobileSettingsTopBar`
   - `src/components/ui/HojoMobileSettingsList`（`HojoMobileSettingsList`、`THojoMobileSettingsListItem`）
   - `src/components/ui/HojoMobileSettingsSwitch`（`HojoMobileSettingsSwitch`）
   - `src/components/ui/HojoMobileSectionDivider`（`HojoMobileSectionDivider`）
2. **页面模式模板（L2）**
   - 已有设置类页面结构：分类页、开关列表页、单选列表页、卡片+列表页。
3. **通用组件层（L3）**
   - 项目通用组件与 Ant Design 5 基础能力（仅在 L1/L2 不满足时使用）。
4. **样式层（L4）**
   - 仅使用现有设计 token；禁止为对稿新增“临时视觉值”。

## 执行流程（强制）

1. **Plan**：先输出实现计划（页面映射、复用组件、路由/i18n 变更点）。
2. **Confirm**：等待用户明确“确认/执行”后再动代码。
3. **Execute**：按最小改动一次性落地页面、入口、预览映射、i18n。
4. **Verify**：执行 lint/规则扫描，确认无新增错误。

## 交付清单

- 页面文件：`src/pages/<domain>/<page>/index.tsx` + `index.module.less`
- 路由入口：`src/pages/layout.tsx`、`src/pages/preview/index.tsx`（如需）
- i18n：六语 namespace 与文案
- 说明：复用了哪些组件、哪些地方做了最小扩展

## 禁止项

- 未经确认按交互稿像素值覆盖现有视觉规范。
- 新增与现有组件库重复能力的同类组件。
- 页面或 SVG 引用 `localhost` / `127.0.0.1` / 临时端口资源。

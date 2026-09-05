# 工作台预览策略（Workbench Preview）

## 为什么要拆目录

原先所有预览逻辑（移动端 vibe 页、桌面页、UI 组件库）都写在 `src/pages/layout.tsx` 里，用 `category === 'ui-component'` 等分支交织在一起。其他人改 vibe 页预览时，很容易连带改掉组件库的 1440 框、滚动、尺寸锁定等行为。

本目录按**预览场景**拆分策略，与具体业务页面解耦。

## 目录约定

| 文件 | 负责范围 | 谁改 |
|------|----------|------|
| `ui-component-policy.ts` | `/ui-component/*` 组件库演示页：1440×900 锁定、框内滚动、垂直居中 | 组件库 / 设计系统维护者 |
| （后续）`app-page-policy.ts` | 移动端 vibe 页：402 等尺寸、缩放 | 各业务设计师 / 前端 |
| （后续）`desktop-page-policy.ts` | 桌面端页：1440、页面内滚动 | 桌面业务 |

**规则：**

1. 改组件库预览 → **只改** `ui-component-policy.ts`（及 `MobilePreview` 若需通用能力）
2. 改 vibe / 业务页预览 → **不要** 动 `ui-component-policy.ts` 或 `layout.tsx` 里组件库相关 import
3. `layout.tsx` 只做壳：读路由 category，委托对应 policy，不再堆新的 `if (ui-component)` 分支

## 推荐协作防护（可选）

1. **CODEOWNERS**：对本目录设置 required review
2. **Cursor / Copilot 规则**：「修改 layout.tsx 时不得改变 UI 组件库预览行为；组件库预览见 `src/workbench-preview/ui-component-policy.ts`」
3. **PR 自检**：动到 `layout.tsx` 且 diff 含 `ui-component` → 需组件库负责人确认

## 进一步隔离（中长期）

若仍频繁冲突，可考虑：

- 组件库单独路由 layout（`/ui-component` 使用 `UiComponentWorkbenchLayout`，与 vibe 页完全两套 shell）
- 预览尺寸状态按 category 分 key 存 localStorage，避免跨分类污染

当前阶段：**策略文件独立 + layout 委托** 已足够挡住大部分误改。

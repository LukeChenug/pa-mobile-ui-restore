---
name: pa-react-ui-standards
description: 在 PA Omni UI 项目中生成、修改和评审 React TypeScript 页面时使用本技能。适用于新建页面/组件、重构 TSX 与 Less、移动端 design-to-code 页面还原、工作台预览模板适配、在 src/pages/index.tsx 注册路由、应用设计 Token、对接 src/utils/api 接口、适配 i18n 文案，以及执行命名和目录规范检查。
---

# PA React UI 规范技能

按本技能完成 PA Omni UI 前端开发，确保结构、命名、样式、路由、API 与 i18n 一致。

> **与仓库同步**：完整 `references/` 与脚本以项目内 `pa-omni-ui/prompt/skills/pa-react-ui-standards/` 为准；本文件为 Cursor 侧副本，内容应与该项目目录保持一致。

## 工作流

1. 先判断任务类型：`新建页面`、`存量页面改造`、`API 对接`、`i18n 适配`、`规范修复`、`交互稿还原 UI`。
   - 若为 `交互稿还原 UI`，先读取并执行子技能：`subskills/structure-first-ui-restore/SKILL.md`（强制先规划、用户确认后再执行；只对齐信息结构，不改视觉规范）。
2. 仅读取本次任务所需的 `references/` 文档（Cursor 侧在同目录 `references/`；若缺失则打开项目内 `pa-omni-ui/prompt/skills/pa-react-ui-standards/references/`）。
3. 编码时遵循硬约束：
   - 使用 React TSX。
   - 优先使用 Ant Design 5.0 **组件**（表单、布局、反馈等）；**图标**按下方「图标选用策略」，而非默认 `@ant-design/icons`。
   - 页面/组件局部样式使用 `index.module.less`，并通过 `import s from './index.module.less'` 引入。
   - 间距、颜色、圆角、尺寸优先使用设计 Token，避免硬编码。
   - **全局变量**：`var(--*)` 与字体类由 `global.less` → `src/components/design/theme-token.*.less` 注入；**不要**在单个 `index.module.less` 里再 `@import` Token 文件。需要主题生效时，业务根容器应带 `data-theme="light"` 或 `data-theme="dark"`。禁止恢复已移除的 `variables.less` 式 Token 文件；字体类只写在 TSX `className`（或 Ant Design `classNames` / `rootClassName`），**禁止**在 Less 里 mixin 混入 `.cnBodyM` 等。详见 `references/design-token-and-style.md`「全局变量与主题作用域」。
   - **图标选用策略**（优先级从高到低）：
     - **已纳入 PA 图标库的资产**（`src/pages/ui-component/iconLibrary/registry/`）：先查 `PA_SYSTEM_ICON_LIBRARY_ENTRIES` / `PA_BUSINESS_ICON_LIBRARY_ENTRIES` 或图标库预览页，业务实现用 **`HojoRemoteSvgIcon`** + `/assets/pa/icon/...`。**禁止** `import` `@/components/ui/pa-icons`（`PaIcon*`、`getPaIconAssetSrc` 等）。System 可附 `color`（默认 `var(--icon-primary)` + 24px）；Business **禁止**附 `color`。详见 `references/icon-library.md`。
     - **Figma / design-to-code 还原（有设计稿）**：优先设计稿图标造型；SVG 按 `references/design-assets-and-svg.md` 落盘到仓库（推荐 `public/assets/<业务域>/`）；禁止页面或 SVG 引用 Figma/插件临时地址（`localhost`、设计工具端口等）；实现可用 `<img src="/assets/...">` 或 `HojoRemoteSvgIcon`（`@/components/ui/HojoRemoteSvgIcon`）加载已落盘 SVG。
     - **无设计稿（vibe coding / 快速迭代）**：优先 `public/assets/` 下按业务子目录（如 `my/`、`meeting-record/`）的同语义切图；通用图形对齐现有头部/列表等已用路径（如 `getOssUriPrefix()` + `assets/global-img/pa/`，页面头可用 `@/components/ui/HojoHeader`）。
     - **兜底**：上述无合适资产时再用 `@ant-design/icons`（Ant Design 5）。
4. 如果任务涉及移动端工作台预览、design-to-code 还原、iPhone 设备框、状态栏或 Home Bar，先阅读 `references/mobile-preview-system-bars.md`。若任务为 **HTML 转页面**，必读 `references/design-token-and-style.md` 中的「HTML 转页面规范」与「全局变量与主题作用域」（CSS 变量 kebab-case、字体类仅用既定列表且不新建字体类、`data-theme` 与禁止 Less mixin 字体类）。
5. **从 Figma / HTML 生成页面时**（与上条叠加），还必须遵守下文 **「从 Figma / HTML 生成页面（硬约束）」**；`prompt/PA规范.md` 中有同名章节可对用户可见说明。
6. 如果在 `src/pages/` 新增页面，必须同步在 `src/pages/index.tsx` 的 `routes` 中注册（放在 `/` 之后优先位置）。若为**通过 HTML 或 Figma 新建页面**，必读 `references/page-routing-workflow.md` 中「通过 HTML 或 Figma 新建页面」：新建页面后须在 **layout 菜单栏添加入口**（在 `src/pages/layout.tsx` 的 `ROUTE_ITEMS` 中新增）；可指定入口如「主页 / 首页」（一级/二级），未指定则按意图规划；`src/pages/` 下目录结构按菜单层级建立路由。
7. 任务涉及用户可见文案时，必须同步适配 i18n（以页面名建立或更新语言文件），并满足六语覆盖硬约束。
8. 任务涉及设计稿切图、头像、图标、波形等静态资源时，先阅读 `references/design-assets-and-svg.md`，禁止引用 localhost 临时资源。
9. 任务涉及会议模块导航时，先阅读 `references/meeting-nav-unification.md`，必须复用统一导航组件，禁止页面内重复实现。
10. 任务涉及移动端单屏页面时，先阅读 `references/mobile-preview-scroll-safearea.md`，必须完成滚动与 safe-area 双重校验。
11. 任务涉及**列表/卡片行右侧「更多」磨砂气泡菜单**（非 `HojoPopup` 全屏/半屏）时，先阅读 `references/hojo-card-more-popover.md`，优先使用 `@/components/ui/HojoCardMorePopover`（及 `HojoCardMorePopoverItem` / `HojoCardMorePopoverDeleteOnly`），避免重复实现触发器与菜单样式。
12. 提交前按“合规检查清单”自检，并执行 `scripts/check_pa_rules.sh [project_root]`（脚本路径：本目录 `scripts/` 或项目 `pa-omni-ui/prompt/skills/pa-react-ui-standards/scripts/`）。

## 从 Figma / HTML 生成页面（硬约束）

与 `prompt/PA规范.md`「从 Figma / HTML 生成页面」章节一致，摘要如下：

### 滚动与页面根

- **默认整页滚动**：工作台内由 `MobilePreview` 滚动层承担；全屏时由 **`body`/文档** 承担。页面根**禁止** `overflow: hidden` 包整页，以免 **`HojoHeader` 的 `sticky` 失效**。
- 非必要不要在页面根再叠 **`overflow-y: auto`** 与外层双滚动。
- **`overflow-x: hidden` 会破坏 `sticky`**：需要裁切时优先 **`overflow-x: clip`**，或仅在更深子节点裁切、且**不包裹** `HojoHeader`。

### HojoHeader

- 有顶栏必须用 **`@/components/ui/HojoHeader`**，禁止用 HTML 稿里的 `nav-header` 等再实现一套。
- **`HojoHeader` 必须是页面主容器的直接子节点（第二层）**，禁止 `floatingHeader` / `pageRoot` 等仅包裹头部的中间层。
- 透明顶栏用 **`HojoHeader` 的 `backgroundColor`** 等 Props，不依赖多余包裹层。
- **无 `HojoHeader` 的页面**：主容器须设 **`padding-top: var(--safe-area-inset-top, 0px)`**，避免顶部被安全区遮挡。
- **所有页面**：主容器须设 **`padding-bottom: var(--safe-area-inset-bottom, 0px)`**（或等价 `calc`），避免底部被 Home 指示条/安全区遮挡。

### StatusBar 与 HomeIndicator

- 由 **`MobilePreview`** 统一提供，**禁止**在业务页再挂一套；**禁止**改 `StatusBar` / `HomeIndicator` **组件实现或默认样式**迁就单页。
- **唯一允许**：在 **`layout.tsx`** 路由上设 **`previewStatusBarTheme`**，只影响 **`StatusBar` 的 `theme`**。**除 theme 外**不要改二者其它属性；**不要**改 `HomeIndicator` 默认 props（无单独 theme 配置则保持模板默认）。

### HTML 内置弹层迁移到 HojoPopup（硬约束）

- 还原 HTML/Figma 页面时，如原稿含手写 `overlay/sheet/popup`，迁移后必须只保留 `HojoPopup` 体系，禁止并存两套弹层实现。
- 同页多弹层优先收敛为**单个 `HojoPopup`** + `activePopup`（或等价状态）切换内容，避免并列多个实例的遮罩冲突。
- 关闭行为统一走 `HojoPopup onClose`（含 mask 点击与右上角关闭），禁止在内容区继续保留一套旧 close 逻辑（除产品明确要求额外按钮）。
- 左侧关闭按钮场景必须使用 `closePosition="left"`，不要手写自定义左上角关闭按钮。
- 必须删除旧 HTML 弹层残留样式/逻辑：`overlayVisible`、手写 overlay 显隐、`transform: translateY(...)`、`transition: transform ...` 等。
- 动画仅使用 `HojoPopup` 自带动画，不叠加旧 HTML 动画。
- 为确保点击遮罩可关闭，避免传会覆盖整层点击区域的 `bodyStyle`（如 `height: 100%` 全屏 body）；底部贴边通过 `containerStyle` 或内容布局实现。
- 局部挂载（工作台预览/卡片容器）必须使用 `getContainer`，不要再用 `createPortal` + 手写遮罩。

## 参考索引

- **PA 图标库（注册表 + `HojoRemoteSvgIcon` 引用）**：`references/icon-library.md`（必读；禁止 `@/components/ui/pa-icons`）
- **列表/卡片行「更多」气泡菜单（HojoCardMorePopover）**：`references/hojo-card-more-popover.md`（受控 open、document 关闭、与 `HojoPopup` 场景区分）
- **`src/components` 分层**：`design/`（Token）、`ui/`（通用 UI，含 `HojoCalendar`、`HojoMessage` / `showHojoMessage` 等）、`feature/`（业务可复用特性，如 `MobilePreview`、`MeetingNav`、`FileUploadArea` / `FileUploadPopup` 等）、`fui/`（可视化 / 卡片类展示组件，强视觉信息卡、插画组合块等）；业务引用使用 `@/components/ui/...`、`@/components/feature/...` 或 `@/components/fui/...`。日历**仅**使用 `@/components/ui/HojoCalendar`（具名导出），**禁止**引用已删除的 `ui/Calendar`。
- **Figma/HTML 页面壳、滚动、HojoHeader、系统栏**：见本文件 **「从 Figma / HTML 生成页面（硬约束）」** 与 `prompt/PA规范.md` 同名章节。
- 交互稿结构还原子技能：`subskills/structure-first-ui-restore/SKILL.md`
- 命名与目录规范：`references/naming-and-structure.md`
- 新建页面与路由注册流程：`references/page-routing-workflow.md`
- 设计 Token 与样式规范：`references/design-token-and-style.md`
- API、路由与通用能力约定：`references/api-router-and-common-hooks.md`
- i18n 适配规范：`references/i18n.md`
- 移动端预览模板与系统栏规范：`references/mobile-preview-system-bars.md`
- 设计资产与 SVG 规范：`references/design-assets-and-svg.md`
- 移动端滚动与安全区规范：`references/mobile-preview-scroll-safearea.md`
- 会议导航统一规范：`references/meeting-nav-unification.md`

## 脚本

- 快速扫描：`scripts/check_pa_rules.sh [project_root]`
- 作用：快速检查命名、页面结构、样式导入、Token 硬编码气味、路由注册提示、i18n 硬编码提示。

## 合规检查清单

- 路径和文件命名符合 kebab-case 要求。
- 组件、枚举、类型、接口命名符合项目规则。
- 局部样式在 `index.module.less`，并使用 CSS Modules 约定。
- 可替换为 Token 的样式值未硬编码。
- 使用设计 Token 的页面根（或预览容器）已按需设置 `data-theme`；未在模块 Less 中 `@import` `theme-token`；未使用已废弃的 `variables.less`；字体类仅在 TSX / `classNames` 使用，未在 Less 中 mixin 字体类。
- 新页面已在 `src/pages/index.tsx` 完成路由注册并设置正确 `category`。若为通过 HTML/Figma 新建，还须在 `src/pages/layout.tsx` 的 `ROUTE_ITEMS` 中添加入口，且 `src/pages/` 目录按菜单层级（可指定如「主页/首页」或按意图规划）建立。
- API 响应通过 `res?.data?.resCode === 'OK'` 判定成功。
- 新增文案已进入页面对应 i18n 文件，不在页面中硬编码。
- 新增/修改 i18n key 已覆盖 `zh-CN`、`en-US`、`zh-HK`、`ja-JP`、`fr-FR`、`es-ES` 六种语言。
- 翻译文案符合“简洁 + 语义准确 + App 专业口吻”，避免长句直译。
- 未出现 `localhost`、`127.0.0.1`、临时端口资源引用到页面或 SVG。
- 关键 SVG（头像/波形/图标）不依赖外链子 SVG，使用可移植的自包含 SVG。
- **图标**：Figma 还原已按稿落盘 SVG；无稿已优先检索 `public/assets/` 与 `global-img/pa`，再考虑 `@ant-design/icons`。
- **图标库资产**：已从 `iconLibrary/registry` 或预览页确认路径；业务页用 `HojoRemoteSvgIcon`；System 按需 `color` + `fontSize`；Business 未附 `color`；未 `import` `@/components/ui/pa-icons`（见 `references/icon-library.md`）。
- **行内「更多」菜单**：列表/卡片行右侧磨砂气泡已用 `HojoCardMorePopover`（或 `DeleteOnly`），未重复手写菜单层；受控 + `document` 关闭与 `references/hojo-card-more-popover.md` 一致。
- 移动端预览页面未重复实现 `StatusBar` / `HomeIndicator`，由预览模板统一承接；未修改 `StatusBar` / `HomeIndicator` 源码或默认样式；除 `layout.tsx` 的 **`previewStatusBarTheme`（仅 StatusBar theme）** 外未改系统栏其它属性。
- **Figma/HTML 新建页**：页面根无 **`overflow: hidden`** 整页包裹；无多余层包裹 **`HojoHeader`**（主容器直接子级即为 `HojoHeader`）；横向裁切优先 **`overflow-x: clip`** 或内层裁切，避免在 `HojoHeader` 祖先上使用 `overflow-x: hidden`。
- **安全区**：所有页面主容器有 **`padding-bottom: var(--safe-area-inset-bottom, 0px)`**；未使用 **`HojoHeader`** 时另有 **`padding-top: var(--safe-area-inset-top, 0px)`**。
- 页面根背景已正确铺满，系统栏区域与内容区不是割裂的独立白块。
- 单屏页面同时满足：`allowScroll: false`（路由层）+ 容器禁滚（页面层）。

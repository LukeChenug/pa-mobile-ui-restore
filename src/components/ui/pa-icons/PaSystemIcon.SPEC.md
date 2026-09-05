# PaSystemIcon 规范（草案 v0.3）

供评审；定稿后再建目录与首批组件。`/assets` 静态 SVG 与本文「系统图标组件」长期可并存，迁移按页面逐步替换即可。

### 范围（只谈 PA 图标库）

- **本规范仅约束**：`@/components/ui/pa-icons` 下的 **PA 系统图标组件**（`PaIcon*` / `PaSystemIcon` 体系）、与 PA 图标资产/图标库页面的配套约定。
- **不在范围内**：Ant Design Icons、`@ant-design/icons`、以及其它第三方/设计体系图标——**不与本文混谈**；存量页面是否仍用它们，由各自模块决定，**不作为 PaSystemIcon 的前置条件或替代关系**。
- **目标**：把「PA 里该统一的那套系统图标」收敛到 **自研组件 + 可选 `/assets`**，便于 PA 图标库维护与视觉一致。
- **试点（已落地）**：个人中心列表 9 项菜单图标 + Storage 行 `PaIconChevronRight`，见 `system/personalCenterMenuIcons.tsx` 与 `system/PaIconChevronRight.tsx`；对应 `/assets/my/personal-center-icon-*.svg` 仍保留供图标库 SVG 区展示，页面已改走组件。
- **默认约定（已实现）**：`system/defaults.ts` 中 **`PA_SYSTEM_ICON_DEFAULT_SIZE = 24`**；着色由 **`system/PaSystemIconRoot.module.less`** 在根 `svg` 上设 **`color: var(--icon-primary)`**（继承 `html[data-theme]` 内 token），与 **`PA_SYSTEM_ICON_DEFAULT_COLOR`** 语义一致。传入 **`style.color`** 可覆盖。图标库说明文案中 **`PA_SYSTEM_ICON_LIBRARY_PREVIEW_SIZE`** 与此默认一致。
- **System icons（components · pilot）与图标库**：列表见 `system/pa-system-icon-library.tsx` 中 **`PA_SYSTEM_ICON_LIBRARY_ENTRIES`**：`id` **与 `PaIcon*` 导出名一致**（便于检索与 `key`）；**`label`** 为图标库卡片**语义化英文展示名**（不含 `16`/`24` 等尺寸后缀）；**`libraryAssetPath`** 为 `public/assets` 下**真实文件名路径**，与对照 SVG 一致。图标库页该区块只渲染 **`<Component />`（不传 `size` / 不覆写 `color`）**，即与 **无参 `PaIcon*` 的默认色、默认尺寸** 一致；**点击卡片复制带引号的 `'/assets/…'` 字面量**（规则同图标库下方 SVG 区；路径段按需 URL 编码）。**`import` + JSX** 用法写在图标库「研发」说明中；**业务实现优先 `PaIcon*`**，再通过 **`size`**、**`className` / `style`**（如 `color`、`opacity`）或外层 **CSS `width` / `height`** 自定义。**`size`** 为根 `<svg>` **正方形边长**（宽高相同）；`viewBox` 非 1:1 时在框内 **`meet`** 等比居中。**关闭**统一为 **`PaIconClose`**（`system-close.svg`），通过 **`size`** / **`className`** 适配场景，不再维护多套 Close 组件或资产。

### 与 Lucide 的关系（仅作词汇参照，零依赖）

- **借鉴**：单组件、**`size` + `currentColor`**、外层控色/控尺寸——**只是描述用法**，方便团队对齐心智模型。
- **不落地**：**不**引入 `lucide-react` 或其它外部图标 NPM 包来充当 PA 系统图标；路径与几何以 **PA 设计稿** 为准，由 **`PaIcon*` 自研实现**。

---

## 1. 适用范围

| 归入 PaSystemIcon（组件） | 继续走 `/assets`（或独立实现） |
| --- | --- |
| 单色 **线性**（描边）或 **面性**（填充），可用 `currentColor` 表达 | 渐变、多色块、噪点滤镜、`fill/stroke="url(#…)"` |
| 语义是通用 UI：导航、关闭、更多、勾选等 | 业务插画、品牌 Logo、空状态大图 |
| 仅在尺寸上不同（16 / 20 / 24） | 强依赖导出像素网格、与设计稿 1:1 绑死的复杂合成 |

**原则**：同一种语义 **一个组件**，尺寸与颜色由调用方控制，**不为尺寸/深浅再复制一份 SVG 文件**。

---

## 2. 组件 API（建议统一）

```tsx
export interface IPaSystemIconProps extends React.SVGProps<SVGSVGElement> {
  /** 视口边长（px），同时设置 width / height */
  size?: number;
  /** 追加在根 `<svg>` 上 */
  className?: string;
}

// 默认：size = 24；根 svg 带 PaSystemIconRoot.module.less（color: var(--icon-primary)）
```

- **颜色**：路径上 **不写死 hex**。描边用 `stroke="currentColor"`；填充用 `fill="currentColor"`。**不在路径上叠固定 `fillOpacity` / `strokeOpacity`**，整图标透明度由 token 或业务侧 `style`/`className` 控制。根 **`svg`** 挂 **`PaSystemIconRoot.module.less`**（`color: var(--icon-primary)`），**`style.color` 可覆盖**。
- **`aria-hidden`**：装饰性图标默认 `true`；若图标单独承载含义（极少），由产品决定并由外层文案或 `aria-label` 补齐，不在规范里默认 `false`。
- **可点击场景**：**不要**在图标组件上绑 `onClick`；统一由 `<button>` / `<a>` 包裹，由父级提供 `aria-label`。

允许透传未冲突的 `SVGProps`（如 `style`），但 **`width` / `height`** 以 `size` 为准，避免双轨。

---

## 3. 视觉与几何（与稿对齐一次）

- **viewBox**：每个图标 **固定唯一** viewBox；不同场景只改输出的 `width/height`（或通过 `size`）。
- **描边**：线宽、线帽、连接方式按设计定一版常量（例如 `strokeWidth={1.33}`、`strokeLinecap="round"`），写在各组件内或 `system/icons.constants.ts`，**禁止** 12px、16px 两套 path。
- **缩放笔宽（可选）**：若要求「放大图标但线宽不变」，在规范层二选一：
  - **A**：全项目 `vectorEffect="non-scaling-stroke"`（需与稿确认）；
  - **B**：线宽随尺寸略调（需表格：size → strokeWidth）。

初稿建议：**先 B（随尺寸）或固定与现有 PA 资源一致**，减少与 Figma 导出差异。

---

## 4. 命名与文件结构（落地时预期）

```
src/components/pa-icons/system/
  PaIconChevronRight.tsx   // 语义：向右，非 nav-forward-16 这种带尺寸命名
  PaIconClose.tsx
  types.ts                 // IPaSystemIconProps
  index.ts                 // 聚合导出，便于 tree-shaking
```

- 组件名：**`PaIcon` + PascalCase 语义**（英语），与文件名一致。
- **禁止** 在组件名里写像素：`PaIconChevron16` ❌。

`@/components/ui/pa-icons` 的 `index` 聚合导出系统图标与 `getPaIconAssetSrc` 等（原 `icon-nav-forward-16px` 已由 `PaIconChevronRight` 替代，不再单独维护路径常量）。

---

## 5. 与现有代码的关系

| 现状 | 目标 |
| --- | --- |
| ~~`PA_ICON_NAV_FORWARD_16` + `<img>`~~（已移除） | 统一 `<PaIconChevronRight size={16} className="…" />` |
| 图标库页（按 `/assets` 扫描） | **可选**：另加「系统图标（组件）」区块，手写导出列表，或 Storybook |
| `PaIconAsset` | 仍用于 **资产路径**；系统图标组件 **不经过** `PaIconAsset` |

---

## 6. 工程与评审检查单（PR 用）

- [ ] 根 `<svg>` 含明确 `viewBox`，且 `fill`/`stroke` 无硬编码品牌色（除 `none`/`transparent`/`currentColor`）。
- [ ] 对外仅暴露统一 `IPaSystemIconProps`（及本图标无额外 props，除非规范扩展）。
- [ ] 新图标已在与旧 `<img src="/assets/…">` 对照页或截图下做过 **亮/暗或主色** 抽样。
- [ ] 可访问性：装饰图 `aria-hidden`；可点击外层有 `aria-label`。

---

## 7. 待你拍板的事项（评审栏）

1. ~~**默认 `size` / 颜色**~~：**已定为 `PA_SYSTEM_ICON_DEFAULT_SIZE = 24`**、**`PA_SYSTEM_ICON_DEFAULT_COLOR = var(--icon-primary)`**（`system/defaults.ts`）。  
2. **线宽策略**：随 `size` 阶梯表 vs `non-scaling-stroke`？  
3. **扩展试点**：下一批 `PaIcon*` 清单。

---

*文档版本：v0.3 草案 | 后续定稿可改文件名或迁至 `docs/` 并链到团队 Wiki。*

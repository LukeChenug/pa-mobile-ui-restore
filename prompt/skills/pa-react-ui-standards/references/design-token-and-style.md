# 设计 Token 与样式规范

优先使用设计 Token，避免硬编码设计值。

## Token 使用优先级

存在匹配 Token 时，优先使用 Token：

- 圆角/间距/尺寸/颜色：使用 CSS 变量 `var(--...)`
- 字体 Token（如 `cnHeadlineMStrong`、`cnBodyM`）：通过 className 使用

## 全局变量与主题作用域（工程约定）

- **定义位置**：CSS 变量与全局字体类定义在 `src/components/design/theme-token.light.less`、`theme-token.dark.less`；与 Figma / 命名对齐时对照 `theme-token.light.ts`、`theme-token.dark.ts`。
- **如何进到页面**：`src/global.less` 已 `@import` 上述文件，业务侧的 `index.module.less` **不要**再 `@import` Token 文件；直接在模块里写 `var(--text-primary)` 等。
- **`data-theme`**：变量与字体类挂在 `[data-theme='light']` / `[data-theme='dark']` 下。需要完整主题时，页面或业务根节点应带 `data-theme="light"` 或 `data-theme="dark"`，与文档根/布局一致。
- **已废弃模式**：不要新增或引用已移除的 `src/components/variables.less` 一类「第二套」Token/字体文件；避免在模块 Less 里重复定义与 `theme-token.*.less` 同名的变量或字体类。
- **字体类只用 className**：禁止在 Less 里用 mixin 混入 `.cnBodyM` 等；在 TSX 拼接 `cnBodyM`，Ant Design 组件用 `classNames` / `rootClassName` 挂到真实 DOM。
- **字体栈**：默认继承 `global.less` 的 `body` 字体；无专项需求不要在页面根上随意改 `font-family`。
- **与文档示例的差异**：部分组件圆角在工程里为 `--radius-comp0`、`--radius-comp1`（`comp` 与数字之间**无**短横线），以 `theme-token.light.less` 实际变量名为准，不要臆造为 `--radius-comp-1`。

## 命名转换规则

若来源 Token 为 camelCase，转换为 CSS 变量 kebab-case：

- `radiusImageS` -> `--radius-image-s`
- `spaceElementsXs` -> `--space-elements-xs`
- `containerPrimary` -> `--container-primary`

## Less 使用示例

```less
.card {
  border-radius: var(--radius-card);
  padding: var(--space-elements-m);
  background: var(--container-primary);
  color: var(--text-primary);
}
```

## 字体类使用示例

```tsx
<h1 className={`cnHeadlineMStrong ${s.title}`}>标题</h1>
<p className={`cnBodyM ${s.content}`}>内容</p>
```

## HTML 转页面规范

涉及 **HTML 转页面** 时，除上述 Token 规范外，还需遵守：

### CSS 变量格式

HTML 中的 CSS 变量须统一为 **kebab-case**，勿用驼峰。

- 替换示例：`var(--textPrimary)` → `var(--text-primary)`，`var(--containerPrimary)` → `var(--container-primary)`，`var(--radiusCard)` → `var(--radius-card)`。
- 规则：凡遇 `var(--xxxYyyZzz)` 形式，一律替换为 `var(--xxx-yyy-zzz)`。

### 字体类名（禁止新建字体类）

字体相关样式**不要新建字体类**，只使用下列既有类名，并添加到元素的 `className`：

```
cnHeadlineXxsStrong, cnHeadlineXsStrong, cnHeadlineSStrong, cnHeadlineMStrong,
cnHeadlineMs, cnHeadlineMsStrong, cnBodyXs, cnBodyS, cnBodyM, cnBodyL, cnBodyXl,
cnBodyMTight, cnDisplayLStrong, cnDisplayMStrong, cnDisplayXsStrong,
cnDisplayXxsStrong, cnDisplayXxs, cnDisplayXxxsStrong, cnHeadlineCustom,
cnAiHeadlineXsStrong, cnAiHeadlineXxs, enHeadlineMStrong, enHeadlineMsStrong,
enBodyL, enBodyM, enBodyS
```

- 上述类主要对应 **font-size、font-weight、line-height**。
- 若设计/HTML 中字体效果在列表中有对应类名，**直接选用该类名并加到对应元素的 `className`**；**不要**再逐条比对 CSS 是否完全匹配，有对应类名即用。

```tsx
// ✅ 正确
<h1 className="cnHeadlineMStrong">标题</h1>
<p className="cnBodyM">正文内容</p>

// ❌ 错误：在 Less 中自建字体样式替代上述类
```

## 硬约束

- 页面/组件局部样式文件保持为 `index.module.less`。
- CSS Modules 类名优先 camelCase。
- 若有可用 Token，不使用裸值颜色/间距/圆角。
- HTML 转页面时：CSS 变量用 kebab-case；字体只用上述字体类列表，不新建字体类。
- 全局 Token 与字体类遵循上文 **「全局变量与主题作用域」**：依赖 `global.less` 注入、`data-theme` 生效域；禁止 `variables.less` 式重复源；禁止 Less mixin 字体类。

# 页面创建与路由注册流程

新建页面时按以下流程执行。

## 创建页面

1. 在 `src/pages/` 下新建 kebab-case 路径目录。
2. 创建 `index.tsx` 与 `index.module.less`。
3. 使用 React TSX 与 CSS Modules 引入方式。

示例：

```tsx
import React from 'react';
import s from './index.module.less';

export default function MyFeaturePage() {
  return <div className={s.container}>My Feature Page</div>;
}
```

```less
.container {
  padding: var(--space-elements-m);
}
```

## 在首页路由导航中注册

新页面创建后，必须修改 `src/pages/index.tsx`。

- 在 `routes` 数组中新增路由项。
- 建议插在 `/` 首页项之后。
- 至少包含 `path`、`title`、`category`（`main`/`demo`/`agreement`/`user`）。
- 适合时添加 Ant Design 图标。

示例：

```tsx
{
  path: '/product/list',
  title: '产品列表',
  description: '查看所有产品信息',
  icon: <ShoppingOutlined />,
  category: 'main',
}
```

## category 选择建议

- `main`：主要业务页面
- `demo`：演示页面
- `agreement`：协议类页面
- `user`：用户相关页面

## 通过 HTML 或 Figma 新建页面（必读）

当用户**通过 HTML 或 Figma 新建页面**时，除按上述流程创建页面外，必须**同时在 layout 的菜单栏添加入口**。

### 菜单入口与目录结构

- **可指定入口**：用户可能指定「layout 菜单栏入口：一级 / 二级」，例如「主页 / 首页」。
  - **一级**：菜单第一层级，对应 `src/pages/` 下第一层目录及路由第一段（如「主页」→ `home`）。
  - **二级**：菜单第二层级，对应第二层目录及路由第二段（如「首页」→ `index`）。
- **未指定时**：根据**页面意图**规划菜单层级与 path（先定一级再定二级）。
- **目录按菜单层级建**：`src/pages/` 下目录结构与菜单层级一致，路由与目录一一对应，均使用 kebab-case。例如「主页 / 首页」→ 目录 `src/pages/home/index/`，路由 `/home/index`。

### 必须完成的步骤

1. 按**菜单层级**在 `src/pages/` 下新建目录（kebab-case），并创建 `index.tsx`、`index.module.less`。
2. 在 **`src/pages/layout.tsx`** 的 **`ROUTE_ITEMS`** 中新增一项（path、title、titleKey、category、previewKey 等），使该页面出现在 layout 菜单栏中。
3. 若项目仍使用 `src/pages/index.tsx` 的 `routes`，也需同步在该处注册。

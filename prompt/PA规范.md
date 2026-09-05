# PA 开发规范

## 基础规范

你是一个 React TypeScript 代码生成助手，代码使用 React TSX 编写，遵循以下规范：

- 组件使用 **Ant Design 5.0**
- 样式使用 **index.module.less**
- Less 引用方式：`import s from './index.module.less'`
- 遵循本文档中的**命名规范**和**目录结构规范**

---

## 命名规范

### 1. 静态文件命名

使用**小写字母、数字、短横线（kebab-case）**组合

**示例：**

- ✅ `user-avatar.png`
- ✅ `icon-close-24px.svg`
- ✅ `banner-home-bg.jpg`
- ❌ `UserAvatar.png`
- ❌ `icon_close.svg`

### 2. 变量命名

| 变量类型 | 命名规则            | 示例                      | 使用场景                   |
| -------- | ------------------- | ------------------------- | -------------------------- |
| 通用变量 | 小驼峰（camelCase） | `userName`, `isLoading`   | 一般变量、函数参数、状态等 |
| 私有变量 | `_` + 小驼峰        | `_userId`, `_handleClick` | 类的私有成员变量           |
| 全局变量 | `__` + 大写蛇形命名 | `__APP_VERSION`, `__ENV`  | 挂载在 window 下的全局变量 |

**示例：**

```typescript
// 通用变量
const userName = 'John';
const isLoading = false;

// 私有变量（类中使用）
class UserService {
  private _userId: string;
  private _handleRequest() {}
}

// 全局变量（挂载在 window）
declare global {
  interface Window {
    __APP_VERSION: string;
    __USER_CONFIG: object;
  }
}
```

### 3. 路由命名

使用**连字符（kebab-case）**

**示例：**

```typescript
// ✅ 正确
/user-profile
/my-settings
/conversation-detail

// ❌ 错误
/userProfile
/mySettings
/conversationDetail
```

### 4. CSS 类名命名

| CSS 类型      | 命名规则             | 示例                              |
| ------------- | -------------------- | --------------------------------- |
| CSS Module    | 小驼峰（camelCase）  | `.cardContainer`, `.btnPrimary`   |
| 普通 CSS/Less | 连字符（kebab-case） | `.card-container`, `.btn-primary` |

**示例：**

```less
// index.module.less（CSS Module）
.cardContainer {
  padding: var(--space-elements-m);
}

.btnPrimary {
  background: var(--container-bp-default);
}
```

```less
// global.less（普通样式）
.card-container {
  padding: 16px;
}

.btn-primary {
  background: #1890ff;
}
```

### 5. 组件与枚举命名

使用**大驼峰（PascalCase）**

**示例：**

```typescript
// 组件
const UserProfile = () => {};
const LoadingButton = () => {};

// 枚举
enum UserStatus {
  Active = 'active',
  Inactive = 'inactive',
}

enum MessageType {
  Text = 'text',
  Image = 'image',
}
```

### 6. 页面级文件命名

使用**连字符（kebab-case）**

**示例：**

```
pages/
├── user-profile.tsx
├── my-settings.tsx
├── conversation-detail.tsx
```

### 7. TypeScript 类型定义

| 类型      | 命名规则                       | 使用场景               |
| --------- | ------------------------------ | ---------------------- |
| Interface | `I` + 名称 + `Props`（如组件） | 需要 export 的公共接口 |
| Type      | `T` + 名称                     | 方法内部定义的类型     |

**示例：**

```typescript
// Interface：用于 export 的公共接口
export interface IHeaderProps {
  title: string;
  onBack?: () => void;
}

export interface IUserInfo {
  userId: string;
  userName: string;
}

// Type：方法内部使用
type TMenuItem = {
  key: string;
  label: string;
};

type TApiResponse<T> = {
  code: string;
  data: T;
};
```

---

## 目录结构规范

```
src/
├── components/
│   ├── design/                    # 设计 Token（Less/TS），不参与业务 UI 拼装
│   ├── ui/                        # 通用 UI：Hojo*、pa-icons 等（@/components/ui/...）
│   ├── feature/                   # 业务可复用特性（@/components/feature/...）
│   ├── fui/                       # 可视化 / 卡片类展示组件（@/components/fui/...）
│   └── i18n.tsx                   # 示例：工程级封装（根目录少量 *.tsx，不属于 ui/feature/fui 子树）
├── pages/                         # 页面目录
│   ├── index.tsx                  # 首页（路由导航页）
│   ├── user/
│   │   └── login/
│   │       ├── components/        # 页面级组件
│   │       │   └── LoginForm/
│   │       │       ├── index.tsx
│   │       │       └── index.module.less
│   │       ├── index.tsx          # 页面入口
│   │       └── index.module.less  # 页面样式
│   └── profile/
│       └── settings/
│           ├── components/
│           ├── index.tsx
│           └── index.module.less
├── utils/                         # 工具函数
│   ├── api/                       # API 定义
│   │   ├── user.ts
│   │   └── chat.ts
│   └── helpers.ts
├── hooks/                         # 自定义 Hooks
│   ├── useUser.ts
│   └── useAuth.ts
└── assets/                        # 资源文件
    ├── images/
    └── icons/
```

### 目录组织原则

> 与仓库内 `prompt/skills/pa-react-ui-standards` 保持一致；若本文与 skill 表述冲突，**以 skill 为准**。
>
> 📁 **`src/components/` 分层（pa-omni-ui）**
>
> - `src/components/design/`：设计 Token，不参与业务 UI 拼装。
> - `src/components/ui/`：跨页面复用的**通用 UI**（控件、容器、列表行、弹层等；如 `HojoHeader`、`HojoPopup`、`HojoButton`、`HojoMessage`、`HojoCalendar`、`pa-icons`）。引用形式：`@/components/ui/<模块名>`。日历**唯一**入口：`import { HojoCalendar } from '@/components/ui/HojoCalendar'`；**禁止**引用已删除的 `@/components/ui/Calendar`。
> - `src/components/feature/`：与业务场景绑定的**可复用特性**（如工作台 `MobilePreview`、`StatusBar` / `HomeIndicator`、会议 `MeetingNav`、`MarkdownViewer`、设置顶栏 `MobileSettingsTopBar`、附件 `FileUploadArea` / `FileUploadPopup`、`AILoadingIcon` 等）。引用形式：`@/components/feature/<模块名>`。**附件上传组件已去掉 `Common` 前缀**，请使用 `FileUploadArea`、`FileUploadPopup` 及类型 `IFileUploadAreaRef`、`IFileUploadPopupProps` 等。
> - `src/components/fui/`：**可视化 / 卡片类**跨页面复用展示组件（营销卡、数据信息卡、复杂插画或装饰性组合块等；偏成品视觉，而非 `ui` 中的基础控件）。引用形式：`@/components/fui/<模块名>`。与 `ui` 的界限：`ui` 负责通用交互与布局原子，`fui` 负责强视觉、卡片化展示单元。
> - `src/components/` 根目录下少量 `*.tsx`（如 `i18n.tsx`）为工程级封装，不属于 `ui` / `feature` / `fui` 子树。
>
> 📁 **通用组件 vs 页面级组件**
>
> - `pages/*/components/`：仅在当前页面使用的组件

> 🗂️ **文件命名一致性**
>
> - Web React：使用 `index.tsx` + `index.module.less`
> - Vue/React Native：文件名与目录名一致（如 `login/login.tsx`）

> 📝 **模块化管理**
>
> - 每个页面独立目录，包含自己的组件、样式和逻辑
> - 相关功能就近组织，便于维护

---

## 页面创建规范

### 1. 约定式路由规则

本项目使用 **ice.js 约定式路由**，在 `src/pages/` 目录下创建文件夹即可自动生成路由。

#### 路由映射规则

| 文件路径                           | 路由地址            |
| ---------------------------------- | ------------------- |
| `pages/index.tsx`                  | `/`                 |
| `pages/user/login/index.tsx`       | `/user/login`       |
| `pages/profile/settings/index.tsx` | `/profile/settings` |
| `pages/about/index.tsx`            | `/about`            |

#### 创建新页面步骤

1. **在 `src/pages/` 下创建文件夹**（使用 kebab-case 命名）

   ```
   src/pages/my-feature/index.tsx
   ```

2. **创建页面文件**

   ```tsx
   // src/pages/my-feature/index.tsx
   import React from 'react';
   import s from './index.module.less';

   export default function MyFeaturePage() {
     return (
       <div className={s.container}>
         <h1>My Feature Page</h1>
       </div>
     );
   }
   ```

3. **创建样式文件**
   ```less
   // src/pages/my-feature/index.module.less
   .container {
     padding: var(--space-elements-m);
   }
   ```

### 2. 路由注册到首页

**⚠️ 重要：创建新页面后，必须在首页路由列表中注册**

#### 注册位置

文件：`src/pages/index.tsx`

在 `routes` 数组的**第一个位置**（首页路由后）添加新路由配置。

#### 配置格式

```typescript
interface RouteItem {
  path: string; // 路由路径（必填）
  title: string; // 页面标题（必填）
  description?: string; // 页面描述（可选）
  icon?: React.ReactNode; // 图标（可选，使用 Ant Design Icons）
  category: 'main' | 'demo' | 'agreement' | 'user'; // 分类（必填）
}
```

#### 分类说明

| category    | 说明       | 颜色标签 |
| ----------- | ---------- | -------- |
| `main`      | 主要功能页 | 蓝色     |
| `demo`      | 演示页面   | 紫色     |
| `agreement` | 协议页面   | 绿色     |
| `user`      | 用户相关   | 橙色     |

#### 注册示例

假设新建了一个页面：`src/pages/chat/index.tsx`

```typescript
// src/pages/index.tsx

import MessageOutlined from '@ant-design/icons/MessageOutlined';

const routes: RouteItem[] = [
  {
    path: '/',
    title: '首页',
    description: '路由导航页面',
    icon: <HomeOutlined />,
    category: 'main',
  },
  // ✅ 在第一个位置添加新路由
  {
    path: '/chat',
    title: '对话',
    description: 'AI 智能对话页面',
    icon: <MessageOutlined />,
    category: 'main',
  },
  // ... 其他路由
];
```

#### 完整示例：创建 `/product/list` 页面

**步骤 1：创建页面目录和文件**

```bash
src/pages/product/list/
├── index.tsx
└── index.module.less
```

**步骤 2：编写页面代码**

```tsx
// src/pages/product/list/index.tsx
import React from 'react';
import s from './index.module.less';
import { List, Card } from 'antd';

export default function ProductListPage() {
  return (
    <div className={s.container}>
      <h1 className="cnHeadlineMStrong">产品列表</h1>
      {/* 页面内容 */}
    </div>
  );
}
```

```less
// src/pages/product/list/index.module.less
.container {
  padding: var(--space-elements-m);
  background: var(--container-primary);
}
```

**步骤 3：在首页注册路由**

```typescript
// src/pages/index.tsx

import ShoppingOutlined from '@ant-design/icons/ShoppingOutlined';

const routes: RouteItem[] = [
  {
    path: '/',
    title: '首页',
    description: '路由导航页面',
    icon: <HomeOutlined />,
    category: 'main',
  },
  // ✅ 新增路由
  {
    path: '/product/list',
    title: '产品列表',
    description: '查看所有产品信息',
    icon: <ShoppingOutlined />,
    category: 'main',
  },
  // ... 其他路由
];
```

### 3. 重要提示

> ✅ **必须注册路由**
>
> 创建新页面后，务必在 `src/pages/index.tsx` 的 `routes` 数组中添加路由配置

> 📍 **插入位置**
>
> 新路由应添加在首页（`/`）之后的第一个位置，保持最新页面在列表顶部

> 🏷️ **选择合适的分类**
>
> 根据页面功能选择合适的 category：`main` / `demo` / `agreement` / `user`

> 🎨 **添加图标**
>
> 推荐为页面添加 Ant Design Icons 图标，提升用户体验

### 4. 通过 HTML 或 Figma 新建页面

当用户**通过 HTML 或 Figma 新建页面**时，除创建页面本身外，必须**同时在 layout 的菜单栏添加入口**。

#### 4.1 菜单栏入口与目录结构

- **可指定入口**：用户可指定在 layout 菜单栏的入口位置，格式示例：**「layout 菜单栏入口：主页 / 首页」**。
  - **一级目录**：对应菜单第一层级（如「主页」），对应 `src/pages/` 下第一层目录与路由第一段。
  - **二级目录**：对应菜单第二层级（如「首页」），对应第二层目录与路由第二段。
- **未指定时**：若用户未指定菜单入口，则根据**页面意图**规划所属菜单层级与路径（先定一级再定二级）。
- **目录与路由一致**：`src/pages/` 下的目录结构**按菜单层级建立**，与路由层级一一对应（一级菜单 → 一层目录，二级菜单 → 二层目录）。目录与路径均使用 kebab-case。

**示例：**

- 指定「主页 / 首页」→ 路由可为 `/home/index`，目录为 `src/pages/home/index/`，并在 `src/pages/layout.tsx` 的 `ROUTE_ITEMS` 中新增一项，归入合适 category。
- 指定「用户 / 设置」→ 路由可为 `/user/settings`，目录为 `src/pages/user/settings/`，同样在 layout 菜单中添加入口。

#### 4.2 必须完成的步骤

1. 在 `src/pages/` 下按**菜单层级**新建对应目录（kebab-case），并创建 `index.tsx`、`index.module.less`。
2. 在 **`src/pages/layout.tsx`** 的 **`ROUTE_ITEMS`** 中新增该页面的路由配置（path、title、titleKey、category、previewKey 等），使入口出现在 layout 菜单栏中。
3. 若项目仍使用 `src/pages/index.tsx` 的 `routes` 作为导航列表，也需在该处同步注册。

---

## 设计 Token 使用规范

### 1. Token 匹配规则

当从 Figma 或 html 中检测到设计变量时，优先匹配 `theme-token.light.ts` 中定义的变量。

### 2. CSS 变量使用规范

对于**圆角、间距、尺寸、颜色**等 CSS 属性，使用 CSS 变量（kebab-case 格式）：

**转换规则：** `camelCase` → `--kebab-case`，如果有跟数字则不分割，比如radiusComp1转换成--radius-comp1

**示例：**

| Token 变量         | CSS 变量使用          | 说明     |
| ------------------ | --------------------- | -------- |
| `radiusImageS`     | `--radius-image-s`    | 圆角     |
| `spaceElementsXs`  | `--space-elements-xs` | 间距     |
| `containerPrimary` | `--container-primary` | 背景色   |
| `textPrimary`      | `--text-primary`      | 文字颜色 |
| `sizeIconM`        | `--size-icon-m`       | 图标尺寸 |

**在 Less 中使用：**

```less
.card {
  border-radius: var(--radius-card);
  padding: var(--space-elements-m);
  background: var(--container-primary);
  color: var(--text-primary);
}

.icon {
  width: var(--size-icon-m);
  height: var(--size-icon-m);
}
```

### 2.1 全局 CSS 变量与字体类的来源（工程约定）

- **唯一来源**：颜色、圆角、间距、尺寸等 **CSS 变量**（`var(--text-primary)`、`var(--space-elements-m)` 等）以及 **中文/展示向字体类**（`cnBodyM`、`cnDisplayXsStrong` 等）统一定义在 `src/components/design/theme-token.light.less`、`theme-token.dark.less` 中；TypeScript 侧对照见 `theme-token.light.ts` / `theme-token.dark.ts`（Figma / 设计变量命名对齐用）。
- **全局注入**：上述 Less 由 `src/global.less` 通过 `@import` 一次性引入，**无需**在单个页面的 `index.module.less` 中再 `@import` Token 文件；模块内直接写 `var(--*)` 即可。
- **`data-theme` 作用域**：Token 与字体类样式挂在 `[data-theme='light']` / `[data-theme='dark']` 选择器下。页面或业务根容器须设置 `data-theme="light"` 或 `data-theme="dark"`（与 `document` / 布局根保持一致），否则对应作用域内的变量与字体类**可能不生效**。
- **禁止**：使用或恢复已移除的 `src/components/variables.less` 等**独立 Token/字体兜底文件**；禁止在业务 Less 中复制一套与 `theme-token.*.less` 重复的变量或字体类定义。
- **字体类禁止 Less 混入**：不要在 `index.module.less` 里用 Less mixin 方式「套用」字体类（例如 `.title { .cnBodyM; }`）。字体相关效果一律在 TSX 的 `className` 中拼接全局类名；使用 Ant Design 等封装组件时，用 `classNames`、`rootClassName` 等 API 把字体类挂到实际文本节点（如 `Input.TextArea` 的 `classNames.textarea`）。
- **字体栈**：默认继承 `global.less` 中 `body` 的字体栈（Montserrat / Noto Sans SC 等）；无产品专项要求时，**不要**在页面根上随意覆盖 `font-family`（如单独写 `Inter`），以免与全局规范不一致。

### 3. 字体 Token 使用规范

对于**字体类 Token**（如 `cnDisplayXsStrong`、`cnBodyM` 等），使用 **className** 方式：

**使用规则：** 在 className 中添加字体类名

**示例：**

```tsx
// 单独使用字体类
<div className="cnDisplayXsStrong">标题文字</div>

// 结合自定义样式
<div className={`cnBodyM ${s.description}`}>描述文字</div>

// 多个类名组合
<h1 className={`cnHeadlineMStrong ${s.title} ${s.primary}`}>大标题</h1>
```

**常用字体类：**

| Token 变量           | className 使用       | 说明                  |
| -------------------- | -------------------- | --------------------- |
| `cnDisplayXsStrong`  | `cnDisplayXsStrong`  | 展示标题（28px/加粗） |
| `cnHeadlineMStrong`  | `cnHeadlineMStrong`  | 大标题（28px/加粗）   |
| `cnHeadlineMsStrong` | `cnHeadlineMsStrong` | 中标题（16px/加粗）   |
| `cnBodyM`            | `cnBodyM`            | 正文（14px/常规）     |
| `cnBodyS`            | `cnBodyS`            | 小正文（12px/常规）   |

### 4. 完整示例

**组件代码：**

```tsx
import React from 'react';
import s from './index.module.less';

const ExampleCard = () => {
  return (
    <div className={s.card}>
      <h2 className={`cnHeadlineMStrong ${s.title}`}>卡片标题</h2>
      <p className={`cnBodyM ${s.content}`}>这是卡片内容描述</p>
      <button className={s.button}>操作按钮</button>
    </div>
  );
};

export default ExampleCard;
```

**样式文件（index.module.less）：**

```less
.card {
  border-radius: var(--radius-card);
  padding: var(--space-card-padding-updown-s) var(--space-card-padding-left-right-s);
  background: var(--container-primary);
  margin-bottom: var(--space-elements-m);
}

.title {
  color: var(--text-title);
  margin-bottom: var(--space-elements-xs);
}

.content {
  color: var(--text-secondary);
  margin-bottom: var(--space-elements-l);
}

.button {
  padding: var(--space-elements-xs) var(--space-elements-m);
  border-radius: var(--radius-comp1);
  background: var(--container-bp-default);
  color: var(--text-inverse);
}
```

### 5. 重要提示

> ✅ **优先使用 Token**
>
> 始终优先使用设计 Token，避免硬编码数值和颜色

> 🎨 **保持一致性**
>
> CSS 变量用于样式属性，className 用于字体样式

> 📝 **命名转换**
>
> - CSS 变量：驼峰 → 短横线（`radiusCard` → `--radius-card`）
> - 字体类名：保持原名（`cnBodyM` → `cnBodyM`）
>
> 🌐 **全局变量**
>
> Token 与字体类以 `theme-token.*.less` 为准、经 `global.less` 注入；页面需带 `data-theme`；勿再引用已废弃的 `variables.less` 式文件；字体类仅写在 TSX `className`，勿在 Less 中 mixin（见 **2.1 全局 CSS 变量与字体类的来源**）。

### 6. HTML 转页面规范

当设计到 **HTML 转页面** 时，除遵循上述 Token 规范外，还需遵守以下规则。

#### 6.1 CSS 变量格式

HTML 中的 CSS 变量须统一为 **kebab-case**，不要使用驼峰形式。

**替换示例：**

| 勿用（驼峰）       | 使用（kebab-case）   |
| ------------------ | -------------------- |
| `var(--textPrimary)`   | `var(--text-primary)`   |
| `var(--containerPrimary)` | `var(--container-primary)` |
| `var(--radiusCard)`    | `var(--radius-card)`    |

**规则：** 凡遇 `var(--xxxYyyZzz)` 形式，一律替换为 `var(--xxx-yyy-zzz)`。

#### 6.2 字体类名使用（禁止新建字体类）

对于字体相关样式，**不要新建字体类**，只使用下方列表中的既有类名，并将对应类名添加到元素的 `className` 上。

**可用字体类列表（仅限使用以下类名）：**

```
cnHeadlineXxsStrong, cnHeadlineXsStrong, cnHeadlineSStrong, cnHeadlineMStrong,
cnHeadlineMs, cnHeadlineMsStrong, cnBodyXs, cnBodyS, cnBodyM, cnBodyL, cnBodyXl,
cnBodyMTight, cnDisplayLStrong, cnDisplayMStrong, cnDisplayXsStrong,
cnDisplayXxsStrong, cnDisplayXxs, cnDisplayXxxsStrong, cnHeadlineCustom,
cnAiHeadlineXsStrong, cnAiHeadlineXxs, enHeadlineMStrong, enHeadlineMsStrong,
enBodyL, enBodyM, enBodyS
```

**说明：**

- 上述类主要对应 **font-size、font-weight、line-height** 等字体相关样式。
- 若设计或 HTML 中的字体效果在该列表中有对应类名，**直接选用该类名并添加到对应 HTML 元素的 `className`**。
- **不要**再根据 CSS 属性逐条比对是否“完全匹配”；有对应类名即用类名，不检查具体 CSS 是否一致。

**示例：**

```tsx
// ✅ 正确：直接使用列表中的类名
<h1 className="cnHeadlineMStrong">标题</h1>
<p className="cnBodyM">正文内容</p>
<span className="cnBodyS">辅助说明</span>

// ❌ 错误：在 Less 中自建字体样式替代上述类
// .title { font-size: 28px; font-weight: 600; line-height: 1.2; }
```

---

## 静态资源管理

### 目录结构规范

所有静态资源（PNG、SVG 图片等）统一放置在 `public/assets/` 目录下，可根据路由或模块创建子文件夹进行分类管理。

### 目录组织示例

```
public/
└── assets/
    ├── home/              # 首页相关资源
    │   ├── banner.png
    │   └── icon-feature.svg
    ├── profile/           # 个人中心相关资源
    │   ├── avatar-default.png
    │   └── icon-setting.svg
    ├── common/            # 公共资源
    │   ├── logo.svg
    │   └── empty-state.png
    └── icons/             # 通用图标
        ├── arrow-right.svg
        └── close.svg
```

### 使用方式

**在组件中引用：**

```tsx
import React from 'react';
import s from './index.module.less';

const HomePage = () => {
  return (
    <div className={s.container}>
      {/* 直接使用绝对路径 */}
      <img src="/assets/home/banner.png" alt="Banner" />

      {/* SVG 图标 */}
      <img src="/assets/icons/arrow-right.svg" alt="Arrow" className={s.icon} />

      {/* 作为背景图 */}
      <div className={s.hero} style={{ backgroundImage: 'url(/assets/common/logo.svg)' }} />
    </div>
  );
};

export default HomePage;
```

**在 Less 中使用：**

```less
.container {
  background-image: url('/assets/home/banner.png');
  background-size: cover;
}

.icon {
  width: var(--size-icon-m);
  height: var(--size-icon-m);
}

.hero {
  background: url('/assets/common/logo.svg') no-repeat center;
}
```

### 命名规范

- 使用小写字母和连字符（kebab-case）
- 语义化命名，清晰表达资源用途
- 示例：
  - ✅ `user-avatar.png`
  - ✅ `icon-close.svg`
  - ✅ `banner-home.png`
  - ❌ `img1.png`
  - ❌ `UserAvatar.png`

### 重要提示

> 📁 **统一管理**
>
> 所有静态资源必须放在 `public/assets/` 目录下，便于统一管理和维护

> 🗂️ **模块化组织**
>
> 根据页面路由或功能模块创建子文件夹，保持目录结构清晰

> 🔗 **路径引用**
>
> 使用 `/assets/...` 绝对路径引用，避免相对路径问题

---

## 用户信息获取

```typescript
import { useUser } from '@/hooks/useUser';
const { userInfo } = useUser();

// UserID 获取方式
const userId = userInfo?.userId;
```

---

## UI 提示（HojoMessage）

基于 antd `message.open` 的全局黑底提示，默认左侧为 OSS 警告 SVG；可通过 `showIcon: false` 关闭图标，或通过 `icon` 传入自定义 `ReactNode`（如 Ant Design Icon）。其余参数与 `message.open` 一致（如 `duration`、`onClose`），类型见 `IHojoMessageOptions`。

```tsx
import { CheckCircleOutlined } from '@ant-design/icons';
import showHojoMessage from '@/components/ui/HojoMessage';

showHojoMessage({ content: '提示内容' });
// 非错误类轻提示：去掉左侧图标
showHojoMessage({ content: '提示内容', showIcon: false });
// 自定义图标
showHojoMessage({
  content: '已完成',
  icon: <CheckCircleOutlined style={{ fontSize: 16, marginRight: 8 }} />,
});

```

### 附件上传（FileUploadArea / FileUploadPopup）

跨页面复用的附件选择区与底部弹层位于 `feature/`，**不再使用 `Common` 前缀**：

```tsx
import FileUploadArea from '@/components/feature/FileUploadArea';
import type { IFileUploadAreaRef } from '@/components/feature/FileUploadArea';
// 弹层由 FileUploadArea 内部引用 @/components/feature/FileUploadPopup，页面一般无需直接 import Popup
```

---

## API 使用规范

### 1. API 定义位置

在 `./src/utils/api/*.ts` 里定义

### 2. 使用方式示例

```typescript
import { getSeatsByShowId } from '@/utils/api/movie';
import showHojoMessage from '@/components/ui/HojoMessage';

const getSeats = async () => {
  if (isLoading) return;
  setIsLoading(true);

  // params: 请求参数（POST请求作为请求体，GET请求作为查询参数）
  // headers: 自定义请求头（可选）
  // opts: 替换URL路径中的占位符，如 /api/{id} 中的 {id}（可选）
  // 注意：http接口封装已处理错误情况，错误也会正常返回，不需要使用 try-catch
  const res = await getSeatsByShowId({
    params: { showId: showId },
    headers: { 'Custom-Header': 'value' }, // 可选
    opts: { id: '123' }, // 可选
  });

  setIsLoading(false);

  if (res?.data?.resCode === 'OK') {
    // 接口加载成功，处理业务逻辑
    const data = res?.data?.resContent;
  } else {
    // 接口失败，处理错误情况
    showHojoMessage({
      content: res?.data?.resMessage || '查询座位信息失败，请稍后再试',
    });
  }
};
```

### 3. API 定义规范

| 请求类型       | 参数传递方式 | 说明                                   |
| -------------- | ------------ | -------------------------------------- |
| POST/PUT/PATCH | `params`     | 作为请求体                             |
| GET/DELETE     | `params`     | 作为查询参数                           |
| URL 路径参数   | `opts`       | 如 `/api/{userId}` 中的 `userId`       |
| 自定义请求头   | `headers`    | 通用 headers 如 `X-User-Id` 会自动添加 |

### 4. API 定义示例

**POST 请求示例：**

```typescript
export const stopConversationChat = async (data: { params: { conversationId: string; messageId: string } }) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/v0/conversation/chat/stop`,
    ...(data || {}),
  });
};

// 调用方式
await stopConversationChat({
  params: { conversationId: 'xxx', messageId: 'yyy' },
});
```

**GET 请求示例（带路径参数）：**

```typescript
export const changeUserAvatar = async (data: object) => {
  return http({
    method: 'get',
    url: '/omniasst-management/api/v0/avatars/switch/{avatarId}',
    ...data,
  });
};

// 调用方式
await changeUserAvatar({ opts: { avatarId: '123' } });
```

### 5. 返回值格式

| 字段         | 说明                            |
| ------------ | ------------------------------- |
| `resCode`    | `'OK'` 表示成功，其他值表示失败 |
| `resMessage` | 错误或成功消息                  |
| `resContent` | 返回的具体数据内容              |

### 6. 重要提示

> ⚠️ **不需要使用 try-catch**
>
> http 封装已在拦截器中处理了错误，错误也会作为正常返回值返回

> ✅ **统一通过 resCode 判断**
>
> 只需判断 `res?.data?.resCode === 'OK'` 即可确定接口是否成功

> 📋 **错误处理**
>
> 接口失败时，通过 `res?.data?.resMessage` 获取错误信息并展示给用户

---

## 路由相关

### Query 参数获取

```typescript
import { useSearchParams } from 'ice';

const [searchParams] = useSearchParams();
const activeTabDefault = searchParams.get('active');
```

### Path 变量获取

```typescript
import { useParams } from 'ice';

const params = useParams();
const conversationId = params?.id || '';
```

### 路由跳转

```typescript
import { history } from 'ice';

// 带 query 参数的跳转
history?.push(`/chat?query=${encodeURIComponent(shortcut.text)}`);

// 普通跳转
history?.push('/chat');

// 带 state 的跳转
history?.push('/chat', { fromRecording: true });
```

---

## 从 Figma / HTML 生成页面（布局、滚动与预览）

以下约定适用于通过 **Figma**、**静态 HTML** 还原或新建 **移动端页面**，并与工作台 **`MobilePreview`** 预览配合。

### 滚动与页面根

1. **默认整页滚动由外层承担**：在工作台中等价于由 `MobilePreview` 内滚动层滚动页面内容；在浏览器全屏模式下等价于由 **`body` / 文档** 承担纵向滚动。业务页面**不要**在页面根容器上使用 **`overflow: hidden`** 包裹整页，以免截断滚动链并导致 **`HojoHeader` 的 `position: sticky` 失效**。
2. **避免与外层重复嵌套滚动**：除非产品明确要求「仅中间某区域滚动」且已评估吸顶等行为，否则不要在页面根上再叠一层 **`overflow-y: auto`** 与预览外层抢滚动。
3. **慎用 `overflow-x: hidden`**：任意祖先上的 `overflow-x: hidden` 在常见浏览器中会导致子元素的 **`position: sticky` 失效**。若需裁切横向溢出，优先使用 **`overflow-x: clip`**，或仅在**不包裹 `HojoHeader` 的更深子节点**上裁切。

### HojoHeader

1. **有顶部导航的页面必须使用** `@/components/ui/HojoHeader`，不要用 HTML 稿里的自定义 `nav-header` / `floating-header` 等再实现一套。
2. **`HojoHeader` 须为页面主容器下的直接子节点（第二层）**：页面根（如唯一的 `cardContainer`、主 `div`）之下**第一个子级即为 `HojoHeader`**，**禁止**再增加仅用于包裹头部的中间层（例如多余的 `floatingHeader`、`pageRoot` 套 `HojoHeader`）。
3. 需要透明顶栏衬在头图下时，使用 **`HojoHeader` 的 `backgroundColor`**（如 `transparent`）等 **Props**，而不是依赖额外包裹 `div` 伪造导航背景。
4. **不使用 `HojoHeader` 的页面**（产品明确无顶栏、或全屏特殊页等）：须在**页面主容器**（与滚动根一致的那一层）设置 **`padding-top: var(--safe-area-inset-top, 0px)`**，避免正文顶缘被状态栏/刘海区域遮挡。`HojoHeader` 自身已含顶部安全区内边距的页面**不要**再重复加一层顶栏高度的 `padding-top`（除非设计另有独立顶栏区且与 Header 并存）。

### 安全区（padding，与 HojoHeader 无关项）

1. **底部（所有页面）**：页面**主容器**（整页滚动时的根容器或唯一主 `div`）须设置 **`padding-bottom: var(--safe-area-inset-bottom, 0px)`**（或与设计稿等价的 `calc(... + var(--safe-area-inset-bottom))`），保证列表末尾、底部按钮、Tab 等不被 **Home 指示条 / 底部安全区** 遮挡。
2. **顶部**：仅当**未使用 `HojoHeader`** 时，按上文在**同一主容器**上补 **`padding-top: var(--safe-area-inset-top, 0px)`**；已用 `HojoHeader` 时一般由组件承担顶部安全区，无需在页面根再叠相同顶距（除非稿面另有要求）。

### StatusBar 与 HomeIndicator（预览系统层）

二者由 **`MobilePreview`** 统一挂载（`src/components/feature/StatusBar`、`HomeIndicator`），仅服务于**工作台设备预览**，**业务页面禁止**：

- 在页面内再实现或重复挂载一套 `StatusBar` / `HomeIndicator`（与工作台预览叠双栏）；
- **修改** `StatusBar`、`HomeIndicator` **组件源码或默认样式**以迁就单个业务页。

**唯一允许的定制**：在 **`src/pages/layout.tsx`** 路由项上通过 **`previewStatusBarTheme`** 传入 `MobilePreview` 的 **`statusBarTheme`**，从而只指定 **`StatusBar` 的 `theme`**（`light` / `dark` 与页面底色匹配，语义以组件 `index.tsx` 注释为准）。**除上述 theme 外，不要**给 `StatusBar` / `HomeIndicator` 增加或改写其它属性；**不要**为单页去改 `HomeIndicator` 的默认行为。

---

## 通用组件

本节主要描述 `src/components/ui` 下带 `Hojo` 前缀的通用控件等的用法。业务特性见 `src/components/feature`；**可视化 / 卡片类**展示组件见 `src/components/fui`（分层说明见上文「目录组织原则」）。

### 1. HojoHeader（页面头部组件）

通用的页面头部组件（原 CommonHeader），包含返回按钮、标题和右侧自定义内容区域。实现路径：`@/components/ui/HojoHeader`。导出常量 `HOJO_HEADER_ID`（根节点 `id` 为 `hojo-header`），可用于测试或锚点定位。

从 Figma / HTML 生成页面时，**放置层级与滚动约束**见上文 **「从 Figma / HTML 生成页面」**。

#### Props

| 属性            | 类型            | 必填 | 默认值   | 说明                                   |
| --------------- | --------------- | ---- | -------- | -------------------------------------- |
| title           | string          | 否   | -        | 页面标题                               |
| onBack          | () => void      | 否   | -        | 返回按钮点击回调，不传则默认返回上一页 |
| className       | string          | 否   | -        | 自定义样式类名                         |
| rightContent    | React.ReactNode | 否   | -        | 右侧自定义内容                         |
| backgroundColor | string          | 否   | '#fff'   | 头部背景色                             |
| backIcon        | string          | 否   | 默认图标 | 自定义返回按钮图标URL                  |

#### 使用示例

```tsx
import HojoHeader from '@/components/ui/HojoHeader';

// 基础使用
<HojoHeader title="用户协议" />

// 自定义返回逻辑
<HojoHeader
  title="设置"
  onBack={() => {
    // 自定义返回逻辑
    history?.push('/home');
  }}
/>

// 添加右侧内容
<HojoHeader
  title="编辑资料"
  rightContent={
    <button onClick={handleSave}>保存</button>
  }
/>

// 自定义背景色和返回图标
<HojoHeader
  title="个人中心"
  backgroundColor="transparent"
  backIcon="/assets/icons/custom-back.svg"
/>
```

### 2. HojoPopup（弹窗组件）

基于 antd-mobile Popup 封装的通用弹窗组件（原 CustomPopup），支持标题、副标题、关闭按钮等配置。实现路径：`@/components/ui/HojoPopup`。

#### Props

| 属性           | 类型                | 必填 | 默认值  | 说明                                          |
| -------------- | ------------------- | ---- | ------- | --------------------------------------------- |
| visible        | boolean             | 是   | -       | 弹窗是否可见                                  |
| onClose        | () => void          | 是   | -       | 关闭弹窗回调                                  |
| children       | React.ReactNode     | 是   | -       | 弹窗内容                                      |
| title          | string              | 否   | ''      | 弹窗标题                                      |
| subtitle       | string              | 否   | ''      | 弹窗副标题                                    |
| type           | string              | 否   | 'close' | 左侧按钮类型：'close'（关闭）或'back'（返回） |
| rightElement   | React.ReactNode     | 否   | -       | 右侧自定义内容                                |
| className      | string              | 否   | ''      | 自定义样式类名                                |
| showHeader     | boolean             | 否   | true    | 是否显示头部                                  |
| showButton     | boolean             | 否   | false   | 是否显示绝对定位的关闭按钮                    |
| bodyStyle      | React.CSSProperties | 否   | -       | 弹窗主体样式                                  |
| style          | React.CSSProperties | 否   | -       | 容器样式                                      |
| containerStyle | React.CSSProperties | 否   | -       | 内容容器样式                                  |
| showScrollbar  | boolean             | 否   | false   | 是否显示滚动条                                |
| maskStyle      | React.CSSProperties | 否   | -       | 遮罩样式（与组件默认半透明背景合并）          |

#### 使用示例

```tsx
import { useState } from 'react';
import HojoPopup from '@/components/ui/HojoPopup';

const MyComponent = () => {
  const [popupVisible, setPopupVisible] = useState(false);

  return (
    <>
      <button onClick={() => setPopupVisible(true)}>打开弹窗</button>

      {/* 基础使用 */}
      <HojoPopup visible={popupVisible} onClose={() => setPopupVisible(false)} title="弹窗标题">
        <div>弹窗内容</div>
      </HojoPopup>

      {/* 带副标题和右侧按钮 */}
      <HojoPopup
        visible={popupVisible}
        onClose={() => setPopupVisible(false)}
        title="选择语言"
        subtitle="请选择您的首选语言"
        rightElement={<button onClick={handleConfirm}>确定</button>}
      >
        <div>语言列表内容</div>
      </HojoPopup>

      {/* 返回按钮样式 */}
      <HojoPopup visible={popupVisible} onClose={() => setPopupVisible(false)} title="详情" type="back">
        <div>详细内容</div>
      </HojoPopup>

      {/* 不显示头部，使用浮动关闭按钮 */}
      <HojoPopup visible={popupVisible} onClose={() => setPopupVisible(false)} showHeader={false} showButton={true}>
        <div>无头部内容</div>
      </HojoPopup>

      {/* 自定义样式和显示滚动条 */}
      <HojoPopup
        visible={popupVisible}
        onClose={() => setPopupVisible(false)}
        title="长列表"
        showScrollbar={true}
        containerStyle={{ maxHeight: '70vh' }}
      >
        <div>长内容列表...</div>
      </HojoPopup>
    </>
  );
};
```

### 3. HojoCalendar（日历组件）

移动端日历：基于 **react-day-picker**（v9）与 antd-mobile **PickerView**；顶部为年月（可点击展开滚轮选年月）与左右切换月，网格内为日期选择。实现路径：`@/components/ui/HojoCalendar`，**具名导出** `HojoCalendar`、类型 **`HojoCalendarProps`**。

**禁止**再使用已删除的 `@/components/ui/Calendar` 或仅文档中的旧称 `CustomCalendar` 路径；新建与改造页面一律 `import { HojoCalendar } from '@/components/ui/HojoCalendar'`。

#### 类型说明

- **`HojoCalendarProps`** = **`DayPickerProps`**（react-day-picker） + 以下扩展：

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `month` | `Date` | 当前展示的月份（受控） |
| `onMonthChange` | `(month: Date) => void` | 切换月份时回调 |

其余行为与 **DayPicker** 一致，常用：`mode`、`selected`、`onSelect`、`disabled`、`showOutsideDays`、`className` 等，以各版本类型定义为准。

#### 使用示例

```tsx
import { useState } from 'react';
import { HojoCalendar } from '@/components/ui/HojoCalendar';

// 单日选择
const [date, setDate] = useState<Date>(new Date());
<HojoCalendar
  mode="single"
  selected={date}
  onSelect={(d) => {
    if (d) setDate(d);
  }}
/>;

// 结束日期不早于开始日期（示例）
<HojoCalendar
  mode="single"
  selected={endDate}
  onSelect={(d) => {
    if (d) setEndDate(d);
  }}
  disabled={[{ before: startDate }]}
/>;
```

#### HTML 内置弹层迁移到 HojoPopup（必遵守）

当页面来源于 HTML/Figma 且原稿里包含 `overlay/sheet/modal/popup` 结构时，统一按以下规则迁移：

1. **只保留一个弹层体系**：页面内不要同时存在「原生 HTML 弹层逻辑」与 `HojoPopup`。迁移后只使用 `HojoPopup`。
2. **优先单实例切换内容**：同页面多个弹层状态（如上传方式/网页链接/进度）优先收敛为一个 `HojoPopup` + `activePopup`（或等价状态）切换 `children` 内容；避免并列多个 `HojoPopup` 实例造成遮罩/层级冲突。
3. **关闭逻辑统一走组件**：点击遮罩关闭与右上角关闭统一通过 `HojoPopup onClose`；不要在内容区再保留一套自定义 close 按钮和并行关闭逻辑（除非产品明确要求额外操作按钮）。
   - 需要把关闭按钮放到左侧时，使用 `closePosition="left"`，不要再手写左上角关闭按钮。
4. **去除旧 overlay 结构与样式**：删除原 HTML 弹层残留样式与逻辑，包括但不限于：
   - `.uploadPopupOverlay/.webLinkPopupOverlay/.bottomSheetOverlay` 等手写遮罩显隐逻辑；
   - `.overlayVisible` 驱动的弹层显示逻辑；
   - `transform: translateY(...)`、`transition: transform ...` 等旧入场动画。
5. **动画只保留 HojoPopup 自带**：迁移后不再叠加 HTML 原有弹层动画，避免双动画和交互延迟。
   - 要同步删除旧 CSS 动画规则（例如 `.xxx-sheet { transform: translateY(...); transition: transform ... }` 与 `.is-visible .xxx-sheet { transform: translateY(0); }`）。
6. **确保遮罩可点击关闭**：不要传会占满整层点击区域的 `bodyStyle`（例如 `height: 100%` 的全屏 body）导致 mask 点击失效；若需要底部贴边，仅通过 `containerStyle`/内容布局处理。
7. **内部挂载场景使用 getContainer**：在工作台预览或局部容器内展示弹层时，使用 `getContainer` 将 `HojoPopup` 挂到目标容器，不再使用 `createPortal` + 手写遮罩。

**推荐写法（示意）：**

```tsx
const [activePopup, setActivePopup] = useState<'upload' | 'webLink' | 'bottomSheet' | null>(null);

<HojoPopup
  visible={activePopup !== null}
  onClose={() => setActivePopup(null)}
  showHeader={false}
  showButton
  fullWidth
  getContainer={popupGetContainer}
>
  {activePopup === 'upload' ? <UploadContent /> : null}
  {activePopup === 'webLink' ? <WebLinkContent /> : null}
  {activePopup === 'bottomSheet' ? <BottomSheetContent /> : null}
</HojoPopup>;
```

#### 本地化与预览

- 星期、年月展示文案依赖 **`react-i18next`**（如 `common.weekday0`～`common.weekday6`、`common.yearMonth` 等），页面需在 i18n 上下文中。
- 工作台 **UI 组件库** 示例：`/ui-component/calendar`；独立 demo：`/demos/calendar`。

### 4. `src/components/ui` 其他 Hojo 组件索引

以下模块与上文 **HojoHeader**、**HojoPopup**、**HojoCalendar** 同属 `src/components/ui/`，统一使用 **`Hojo` 前缀** + **PascalCase** 组件名；原 `Custom*` / `Common*`（除仍保留在 `feature` 或可迁移至 `fui` 的展示块外）已迁移至此目录。详细 Props 以各目录下 `index.tsx` 为准。**复杂插画型、卡片化可视化**新组件请优先落在 `src/components/fui/`，勿与 `pa-icons` 中 `PaIcon*` 语义图标混放。

| 目录 | 默认导出 / 具名导出 | 说明 |
| --- | --- | --- |
| `HojoButton` | `HojoButton` | 主按钮（原 CustomButton） |
| `HojoPopup` | `HojoPopup` | 见上文 |
| `HojoToast` | `HojoToast`（`show` / `clear`） | 原 CustomToast |
| `HojoTabs` | `HojoTabs` | 原 CustomTabs |
| `HojoEmptyContent` | `HojoEmptyContent`，常量 `HOJO_EMPTY_NO_TRANSCRIPT_SVG` | 原 CustomEmptyContent |
| `HojoCalendar` | `HojoCalendar`（具名），`HojoCalendarProps` | 见上文 **§3 HojoCalendar**；勿再用已删除的 `ui/Calendar` |
| `HojoTimePicker` | `HojoTimePicker`，类型 `IHojoTimePickerProps` | 原 CustomTimePicker |
| `HojoHeader` | `HojoHeader`，`HOJO_HEADER_ID` | 见上文 |
| `HojoSpin` | `HojoSpin` | 原 CommonSpin |
| `HojoLoadingDot` | `HojoLoadingDot` | 加载点动画 |
| `HojoMobileSettingsList` | `HojoMobileSettingsList`，`THojoMobileSettingsListItem` 等 | 原 MobileSettingsList |
| `HojoMobileSectionDivider` | `HojoMobileSectionDivider` | 原 MobileSectionDivider |
| `HojoMobileSettingsSwitch` | `HojoMobileSettingsSwitch` | 原 MobileSettingsSwitch |
| `HojoMobileCard` | `HojoMobileCard` | 原 MobileCard |
| `HojoRemoteSvgIcon` | `HojoRemoteSvgIcon` | 原 RemoteSvgIcon |
| `HojoMessage` | `showHojoMessage`，类型 `IHojoMessageOptions` | 原 `feature/ShowMessageInfo`，antd 全局 Message 黑底样式，支持 `icon` / `showIcon` |
| `HojoAddVoiceprintCard` | `HojoAddVoiceprintCard` | 原 add-voiceprint-card |
| `pa-icons` | `PaIcon*` 等；部分插画组件可能由 `feature/` 或 `fui/` 实现后经此再导出 | 系统图标库入口 `@/components/ui/pa-icons`；**新增**非 PaIcon 体系的插画/卡片请放 `@/components/fui/<模块>` |

### 5. useTextToSpeech（文本转语音 Hook）

提供文本转语音（TTS）功能的自定义 Hook，支持一次性播放和流式播放两种模式。

#### 参数

| 参数            | 类型   | 必填 | 默认值 | 说明                 |
| --------------- | ------ | ---- | ------ | -------------------- |
| samplingRate    | number | 否   | 24000  | 音频采样率           |
| bufferSizeRatio | number | 否   | 1      | 缓冲区大小比例（秒） |

#### 返回值

| 属性           | 类型                                               | 说明                           |
| -------------- | -------------------------------------------------- | ------------------------------ |
| isPlaying      | boolean                                            | 是否正在播放                   |
| audioLoading   | boolean                                            | 音频是否正在加载               |
| play           | (text: string, opts?: TVoiceOpts) => Promise<void> | 播放文本（一次性发送完整文本） |
| stop           | () => void                                         | 停止播放                       |
| cleanup        | () => void                                         | 清理资源（组件卸载时调用）     |
| startStream    | () => Promise<void>                                | 开始流式播放                   |
| sendStreamText | (text: string, opts?: TVoiceOpts) => void          | 发送流式文本（增量）           |
| endStream      | (opts?: TVoiceOpts) => void                        | 结束流式播放                   |

#### TVoiceOpts 类型

```typescript
type TVoiceOpts = {
  voiceId?: string; // 声音ID
  platform?: number; // 平台标识
};
```

#### 使用示例

**一次性播放模式：**

```tsx
import { useEffect } from 'react';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';

const MyComponent = () => {
  const {
    play: playTextToSpeech,
    stop: stopTextToSpeech,
    cleanup: cleanupSpeech,
    isPlaying,
    audioLoading,
  } = useTextToSpeech();

  // 播放文本
  const handlePlay = () => {
    playTextToSpeech('这是要播报的文本内容');
  };

  // 停止播放
  const handleStop = () => {
    stopTextToSpeech();
  };

  // 组件卸载时清理资源
  useEffect(() => {
    return () => {
      cleanupSpeech();
    };
  }, [cleanupSpeech]);

  return (
    <div>
      <button onClick={handlePlay} disabled={audioLoading}>
        {isPlaying ? '播放中...' : '开始播放'}
      </button>
      <button onClick={handleStop} disabled={!isPlaying}>
        停止
      </button>
    </div>
  );
};
```

**流式播放模式（用于实时文本生成场景）：**

```tsx
import { useEffect, useState } from 'react';
import { useTextToSpeech } from '@/hooks/useTextToSpeech';

const StreamingComponent = () => {
  const {
    startStream,
    sendStreamText,
    endStream,
    stop: stopTextToSpeech,
    cleanup: cleanupSpeech,
    isPlaying,
  } = useTextToSpeech();

  const [streamingText, setStreamingText] = useState('');

  // 开始流式播放
  const handleStartStream = async () => {
    await startStream();
  };

  // 监听文本变化，增量发送
  useEffect(() => {
    if (isPlaying && streamingText) {
      sendStreamText(streamingText);
    }
  }, [streamingText, isPlaying, sendStreamText]);

  // 结束流式播放
  const handleEndStream = () => {
    endStream();
  };

  // 停止播放
  const handleStop = () => {
    stopTextToSpeech();
  };

  // 组件卸载时清理资源
  useEffect(() => {
    return () => {
      cleanupSpeech();
    };
  }, [cleanupSpeech]);

  return (
    <div>
      <button onClick={handleStartStream}>开始流式播放</button>
      <button onClick={handleEndStream}>结束流式</button>
      <button onClick={handleStop}>停止播放</button>
      {/* 模拟流式文本生成 */}
      <input
        value={streamingText}
        onChange={(e) => setStreamingText(e.target.value)}
        placeholder="输入文本会实时播放"
      />
    </div>
  );
};
```

**自定义配置和声音参数：**

```tsx
import { useTextToSpeech } from '@/hooks/useTextToSpeech';

const MyComponent = () => {
  // 自定义采样率和缓冲区大小
  const { play, cleanup } = useTextToSpeech({
    samplingRate: 16000,
    bufferSizeRatio: 0.5,
  });

  // 指定声音ID和平台
  const handlePlayWithVoice = () => {
    play('播报内容', {
      voiceId: 'voice_001',
      platform: 1,
    });
  };

  useEffect(() => {
    return () => cleanup();
  }, [cleanup]);

  return <button onClick={handlePlayWithVoice}>使用指定声音播放</button>;
};
```

#### 重要提示

> ⚠️ **必须清理资源**
>
> 在组件卸载时务必调用 `cleanup()` 方法，以释放 WebSocket 连接和音频资源

> 🔄 **流式播放场景**
>
> 流式播放适用于 AI 对话、实时字幕等场景，通过 `sendStreamText` 增量发送文本，避免重复发送已播放内容

> 🎵 **播放状态管理**
>
> 使用 `isPlaying` 和 `audioLoading` 状态控制 UI 交互，避免重复触发播放

---

--- i18n

请你参照@src/i18n 使用方式 帮我适配 /role-switch 页面的 i18n 要求对于新的页面创建一个以页面命名的.ts存放所有的文字标识

/role-switch 更换为具体页面名称即可

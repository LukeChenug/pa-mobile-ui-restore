# 移动端页面还原 — PA项目UI设计研发

本项目为 PA 项目移动端页面的高保真 UI 还原工程，旨在提供标准化的前端组件代码，供研发团队直接复用。

## 1. 项目概要

*   **当前页面**: 日程管理 - 日程详情卡片 (`ScheduleDetailCard`)
*   **目标**: 实现像素级 UI 还原，并对接研发提供的 Token 系统。
*   **预览**: 运行 `npm run dev` 即可查看模拟手机环境下的页面效果。

## 2. 技术栈

*   **框架**: React + TypeScript
*   **构建工具**: Vite
*   **样式库**: Tailwind CSS (配合 CSS Variables)
*   **资源管理**: 本地化 SVG/PNG 资源

## 3. 目录结构

```text
src/
├── app/
│   └── ScheduleDetailCard.tsx  # [核心] 日程详情卡片组件
├── assets/
│   └── images/                 # [资源] 本地化图片资源 (SVG, PNG)
├── App.tsx                     # [预览] 手机外壳模拟器
├── index.css                   # [样式] CSS 变量定义 (Token 注入)
└── main.tsx                    # 入口文件
```

## 4. UI 还原标准

### 4.1 布局与定位
*   组件内部采用了 **Absolute Positioning** (绝对定位) 以确保对 Figma 设计稿的像素级还原。
*   卡片宽度基准：`386px` (适配常规移动端屏幕宽度)。
*   **注意**: 在集成到响应式布局中时，建议保持卡片内部比例，或使用 `scale` 进行适配。

### 4.2 颜色 Token 系统
本项目已对接研发提供的 `theme-token.light.less`，通过 Tailwind CSS 映射到 CSS 变量。

| Tailwind 类名 | CSS 变量 (Token) | 描述 | 备注 |
| :--- | :--- | :--- | :--- |
| `text-primary` | `var(--text-primary)` | 主要文字 | 对应 `#2b2d28` |
| `text-secondary` | `var(--text-secondary)` | 次要文字 | 对应 `#2b2d28` (50% opacity) |
| `bg-app-bg` | `var(--app-bg)` | 应用背景 | 默认为 `#F2F2F2` |
| `text-gold` | - | 品牌金色 | `#AE9030` (设计特有) |
| `bg-gold-base` | `var(--text-bt-default)` | 金色底色 | `#997B1B` |

### 4.3 资源管理
*   所有图标 (Icon) 和装饰性图片均已下载至 `src/assets/images/`。
*   代码中通过 `import` 方式引入，不依赖任何外部 URL。
*   冗余资源已清理。

## 5. 研发接入指南

1.  **复制组件**: 将 `src/app/ScheduleDetailCard.tsx` 复制到目标项目。
2.  **迁移资源**: 将 `src/assets/images` 文件夹内容复制到目标项目的资源目录，并更新引用路径。
3.  **配置 Token**:
    *   确保目标项目已定义了对应的 CSS 变量 (如 `--text-primary`)。
    *   或者将本项目 `tailwind.config.js` 中的 `colors` 配置合并到目标项目配置中。
4.  **使用**:
    ```tsx
    import ScheduleDetailCard from './path/to/ScheduleDetailCard';

    // 在页面中使用
    <ScheduleDetailCard />
    ```

## 6. 开发命令

*   **安装依赖**: `npm install`
*   **启动预览**: `npm run dev`
*   **构建**: `npm run build`

## 7. 文档资源

*   [📅 Figma MCP 还原效率提升指南 (Design-to-Code SOP)](docs/DESIGN_TO_CODE_GUIDE.md) - 包含 UI 还原的最佳实践和提效技巧。


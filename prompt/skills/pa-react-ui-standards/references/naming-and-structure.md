# 命名与目录规范

默认遵循以下命名与目录规则。

## 命名规则

- 静态资源文件名：kebab-case
- 示例：`user-avatar.png`、`icon-close-24px.svg`

- 普通变量/函数/状态：camelCase
- 类私有成员：`_camelCase`
- Window 全局变量：`__UPPER_SNAKE_CASE`

- 路由路径：kebab-case 分段
- 示例：`/user-profile`、`/my-settings`

- CSS 类名：
- 在 `*.module.less` 中优先使用 camelCase
- 在全局样式中使用 kebab-case

- 组件名、枚举名：PascalCase
- 示例：`UserProfile`、`MessageType`

- 页面目录：kebab-case 目录名 + `index.tsx`

- TypeScript 类型：
- 对外导出的接口：`I<Name>` 或 `I<Name>Props`
- 局部类型别名：`T<Name>`

## 目录规则

建议按以下结构组织：

- `src/components/design/`：设计 Token（Less/TS）
- `src/components/ui/`：跨页面复用的**通用 UI**（控件、容器、列表行、弹层等：`HojoHeader`、`HojoPopup`、`HojoButton`、`HojoMessage`（`showHojoMessage`）、`HojoCalendar`（具名 `HojoCalendar`，日历唯一入口）、`HojoRemoteSvgIcon` 等），引用 `@/components/ui/<模块>`。**勿使用已删除的 `Calendar` 目录**（已并入 `HojoCalendar`）
- `src/pages/ui-component/iconLibrary/`：PA 图标库预览与注册表（`registry/`）；业务引用图标见 `references/icon-library.md`，**禁止** `@/components/ui/pa-icons`
- `src/components/feature/`：业务域**可复用特性**（与具体业务流程或域绑定：`MobilePreview`、`StatusBar`、`HomeIndicator`、`MeetingNav`、`MobileSettingsTopBar`、`MarkdownViewer`、`FileUploadArea`、`FileUploadPopup`、`AILoadingIcon` 等），引用 `@/components/feature/<模块>`；附件上传组件**无 `Common` 前缀**
- `src/components/fui/`：**可视化 / 卡片类**跨页面复用展示组件（营销卡、数据信息卡、复杂插画/装饰性组合块等，偏成品视觉而非基础控件），引用 `@/components/fui/<模块>`。与 `ui` 区分：`ui` 为通用交互与布局原子；`fui` 为强视觉、卡片化展示单元
- `src/pages/**/components/`：页面内局部组件
- `src/utils/api/*.ts`：接口定义
- `src/hooks/`：通用 Hooks
- `public/assets/`：静态资源

## 样式引入规则

页面或组件局部样式统一使用：

```tsx
import s from './index.module.less';
```

## 静态资源引用规则

图片、SVG 等放在 `public/assets/` 下，并用绝对路径引用：

- `/assets/home/banner.png`
- `/assets/icons/close.svg`

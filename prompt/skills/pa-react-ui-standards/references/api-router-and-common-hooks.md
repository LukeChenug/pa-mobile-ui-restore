# API、路由与通用能力约定

使用以下项目约定处理数据请求、路由与复用能力。

## API 定义位置

接口定义放在：

- `src/utils/api/*.ts`

## API 调用约定

- 请求参数支持 `params`、`headers`、`opts`。
- URL 占位符（如 `/api/{id}`）通过 `opts: { id: '...' }` 传入。
- 项目 HTTP 封装通常已统一处理错误流程，标准场景可不强制 try-catch。
- 成功判定统一使用：

```ts
res?.data?.resCode === 'OK'
```

- 失败时优先展示 `res?.data?.resMessage`，并提供兜底文案。

## 用户信息获取

```ts
import { useUser } from '@/hooks/useUser';
const { userInfo } = useUser();
const userId = userInfo?.userId;
```

## UI 提示组件（HojoMessage）

```ts
import showHojoMessage from '@/components/ui/HojoMessage';

showHojoMessage({ content: '提示内容' });
showHojoMessage({ content: '轻提示', showIcon: false });
// icon?: React.ReactNode — 自定义左侧图标，不传则使用默认 OSS 警告 SVG
```

## 日历（HojoCalendar）

**唯一**日历入口：`@/components/ui/HojoCalendar`（具名导出 `HojoCalendar`）。已删除的 `@/components/ui/Calendar` 不得再引用。

类型为 **`DayPickerProps` + `month?` + `onMonthChange?`**（react-day-picker v9）。常见：`mode="single"`、`selected`、`onSelect`、`disabled` 等。

```tsx
import { useState } from 'react';
import { HojoCalendar } from '@/components/ui/HojoCalendar';

const [date, setDate] = useState<Date>(new Date());

<HojoCalendar
  mode="single"
  selected={date}
  onSelect={(d) => {
    if (d) setDate(d);
  }}
/>;
```

- 年月标题、星期等依赖 **`react-i18next`**（`common.*`），需在 i18n 上下文中使用。
- 示例页：工作台 `/ui-component/calendar`，独立路由 `/demos/calendar`。

## ice 路由工具

- Query 参数：

```ts
import { useSearchParams } from 'ice';
const [searchParams] = useSearchParams();
```

- Path 参数：

```ts
import { useParams } from 'ice';
const params = useParams();
```

- 页面跳转：

```ts
import { history } from 'ice';
history?.push('/chat');
```

## 复用能力优先

在重复造轮子前，优先评估现有能力：

- `@/components/ui/HojoHeader`
- `@/components/ui/HojoPopup`
- `@/components/ui/HojoButton`、`@/components/ui/HojoToast`（`HojoToast.show`）、`@/components/ui/HojoMobileSettingsList`
- `@/components/ui/HojoRemoteSvgIcon`；图标注册表 `@/pages/ui-component/iconLibrary/registry`（见 `references/icon-library.md`，禁止 `@/components/ui/pa-icons`）
- `@/components/ui/HojoCalendar`（具名 `HojoCalendar`，勿用已删除的 `ui/Calendar`）
- `@/components/ui/HojoMessage`（`showHojoMessage`，支持 `icon` / `showIcon`）
- `@/components/feature/MobilePreview`、`@/components/feature/MeetingNav`、`@/components/feature/MobileSettingsTopBar`
- `@/components/feature/MarkdownViewer`、`@/components/feature/FileUploadArea`、`@/components/feature/FileUploadPopup`
- `@/components/fui/...`（可视化 / 卡片类组件，按模块名引用）
- `@/hooks/useTextToSpeech`

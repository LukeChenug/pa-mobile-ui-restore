# CustomEmptyContent 组件说明

空状态占位组件：展示图片 + 文案，居中显示。适用于列表无数据、搜索无结果等场景。

## 引入

```tsx
import CustomEmptyContent from '@/components/ui/HojoEmptyContent';
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| svgSrc | 空状态图片地址 | string | `/assets/my/empty-84px.svg` |
| title | 主文案 | string | i18n `custom-empty-content.defaultTitle`（通用「暂无内容」）；业务场景请传入 `title` / `svgSrc` 覆盖 |
| style | 容器样式 | React.CSSProperties | {} |
| verticalAlign | 在父级定位容器内：`center` 垂直居中；`fromTop` 距顶 `fromTopInset` | `'center' \| 'fromTop'` | `center` |
| fromTopInset | `verticalAlign=fromTop` 时距容器顶部 px | number | `100` |

## 使用示例

```tsx
// 默认
<CustomEmptyContent />

// 自定义文案
<CustomEmptyContent title="暂无记录" />

// 自定义图片与样式
<CustomEmptyContent
  svgSrc="/assets/empty.svg"
  title="暂无数据"
  style={{ padding: 20 }}
/>

// 会议录音：无原文转写（六语 key：custom-empty-content.noTranscriptTitle）
import CustomEmptyContent, { CUSTOM_EMPTY_NO_TRANSCRIPT_SVG } from '@/components/ui/HojoEmptyContent';
<CustomEmptyContent svgSrc={CUSTOM_EMPTY_NO_TRANSCRIPT_SVG} title={t('noTranscriptTitle')} />
```

## 说明

- 容器为 `position: absolute` 且水平垂直居中，父级需设 `position: relative` 或保证有高度。
- 标题使用字体类 `cnHeadlineXsStrong`。
- 默认图为 `public/assets/my/empty-84px.svg`；默认文案为 `defaultTitle`。无转写场景用 `noTranscriptTitle` + `record-no-transcript-80.svg`（见 UI 组件库示例页）。
- 会议录音空列表示例页 `/meeting-record-empty`：无转写预设 + `verticalAlign="fromTop"`、`fromTopInset={100}`（插图距空态容器顶 100px）。

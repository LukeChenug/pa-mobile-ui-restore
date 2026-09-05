# LoadingDot 组件说明

三点点状加载动画，适用于内联或轻量加载提示。

## 引入

```tsx
import LoadingDot from '@/components/ui/HojoLoadingDot';
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| className | 外层容器类名 | string | '' |
| dotClassName | 每个点的类名 | string | '' |
| type | 颜色主题 | 'light' \| 'dark' | 'dark' |
| dotSize | 点的尺寸（px） | number | 5 |
| gap | 点之间的间距（px） | number | 4 |

## 使用示例

```tsx
// 默认深色
<LoadingDot />

// 浅色（用于深色背景）
<LoadingDot type="light" />

// 自定义尺寸与间距
<LoadingDot dotSize={8} gap={6} type="dark" />
```

## 说明

- 动画为跳动 + 透明度变化，三个点依次延迟 0.2s。
- `type="light"` 使用 `--text-inverse`，`type="dark"` 使用 `--text-primary`。

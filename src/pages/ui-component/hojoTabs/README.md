# CustomTabs 组件说明

基于 Ant Design Tabs 的封装，支持通过 `tabItems` 配置标签项，内容可为 React 节点或懒加载组件；可选 sticky 吸顶。

## 引入

```tsx
import CustomTabs from '@/components/ui/HojoTabs';
```

## Props

| 属性 | 说明 | 类型 | 默认值 |
|------|------|------|--------|
| tabItems | 标签项配置 | ITabItem[] | [] |
| defaultActiveKey | 默认选中标签 key | string | tabItems[0]?.key |
| className | 外层类名 | string | - |
| style | 外层样式 | React.CSSProperties | - |
| isSticky | 是否吸顶 | boolean | false |
| stickyTop | 吸顶时 top 值（px） | number | - |
| onChange | 切换回调 | (activeKey: string) => void | - |

## ITabItem

| 属性 | 说明 | 类型 |
|------|------|------|
| key | 唯一 key | string |
| label | 标签文案 | string |
| children | 标签内容（与 component 二选一） | React.ReactNode |
| component | 懒加载组件（与 children 二选一） | React.LazyExoticComponent<ComponentType<any>> |
| props | 传给 component 的 props | any |

## 使用示例

```tsx
// 使用 children
<CustomTabs
  tabItems={[
    { key: '1', label: '标签一', children: <div>内容一</div> },
    { key: '2', label: '标签二', children: <div>内容二</div> },
  ]}
  onChange={(key) => console.log(key)}
/>

// 吸顶
<CustomTabs
  isSticky
  stickyTop={44}
  tabItems={items}
/>
```

## 说明

- 使用 `component` 时内容会被 `<Suspense>` 包裹，需配合 `React.lazy()`。
- 吸顶时依赖 CSS 变量 `--tabs-sticky-top`，需同时设置 `isSticky` 与 `stickyTop`。

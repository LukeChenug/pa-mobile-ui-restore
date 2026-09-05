# 会议导航统一规范

用于会议模块页面，避免导航栏在不同页面反复偏移或样式漂移。

## 组件复用硬约束（必须）

- 会议模块页面顶部导航必须复用统一导航组件（如 `MeetingNav`）。
- 禁止在页面内重复实现独立导航 DOM + 样式。

实现位置：`src/components/feature/MeetingNav/`。业务引用：

```ts
import MeetingNav from '@/components/feature/MeetingNav';
```

## 参数口径规范

- `backLabel`：必须来自 i18n（无硬编码）。
- `title`：必须来自页面语义 key，避免临时文案。
- `topOffset` / `buttonSize` / `horizontalPadding`：仅在必要时覆盖，避免随意改动默认值。

## 视觉一致性规范

- 返回按钮可点击区域、图标尺寸、标题居中策略保持一致。
- 深浅色模式通过统一 tone 参数控制，不在页面散落条件样式。
- 右侧按钮位（保存/更多）通过 `rightContent` 插槽注入，不破坏主结构。

## 验收动作

- 至少对比一个“已验证正确”的会议页面导航位置。
- 在三种预览尺寸下检查顶部间距一致性。
- 与 safe-area 叠加场景下确认无双倍偏移。

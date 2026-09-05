# HojoCardMorePopover（卡片/列表行「更多」气泡菜单）

实现代码：`src/components/ui/HojoCardMorePopover/`。用于**列表行或卡片右上角**的「更多」触发器 + **磨砂玻璃**下拉菜单（非全屏弹层，与 `HojoPopup` 底栏/面板场景区分）。

## 何时使用

- 知识库、加工动态等**行内操作**：编辑、归档、删除等 1～多项。
- 需要与现有行布局一致：触发器为圆角可点区域，菜单 `absolute` 贴触发器下方、右对齐（见组件 Less）。

**不要用**本组件替代 `HojoPopup` 的半屏/全屏表单或复杂弹层；二者职责不同。

## 导出与演示页

| 符号 | 说明 |
| --- | --- |
| 默认导出 `HojoCardMorePopover` | 受控气泡 + 自定义 `children` 菜单项 |
| `HojoCardMorePopoverItem` | 菜单内单行（`role="menuitem"`） |
| `HojoCardMorePopoverDeleteOnly` | 仅「删除」一项的快捷封装 |
| `HOJO_CARD_MORE_*_ICON_SRC` | 与知识库详情等页面一致的 OSS 图标 URL（删除、换图标、归档等） |

演示与用法说明：`src/pages/knowledge/hojo-card-more-popover/`（路由 `/knowledge/hojo-card-more-popover`，工作台预览 key：`ui-component-hojo-card-more-popover`）。

## API 要点

### `HojoCardMorePopover`

- **受控**：`open`、`onOpenChange`（与列表行一致时，父级常用**单一 key** 表示当前展开的行）。
- **无障碍**：必须传 `triggerAriaLabel`（如 i18n「更多」）。
- **可选**：`trigger`（覆盖默认 `PaIconMore24`）、`moreIconSize`（默认 16）、`menuClassName` / `wrapClassName`。
- **子节点**：一个或多个 `HojoCardMorePopoverItem`（或 `DeleteOnly` 内部已包好的项）。

### `HojoCardMorePopoverItem`

- `children`：文案（建议走 i18n）。
- `icon`：左侧 24×24 区，常为 `<img src={…} alt="" width={24} height={24} />` 或小型 `PaIcon*`（按稿传 `size`）。
- `danger`：危险操作（如删除）使用错误色样式。
- `onClick`：建议在回调里 **`e.stopPropagation()`**，避免冒泡到行点击；执行后通常 **`onOpenChange(false)`** 或清空当前 open key。

### `HojoCardMorePopoverDeleteOnly`

- 仅一项删除时优先使用：`deleteLabel`、`onDelete`；内部已带删除图标与 `danger` 样式。

## 点击外部关闭（必读）

组件**不**内置 document 监听。与 `k01`/`k08` 等列表一致时，在**父组件** `useEffect` 里对 `document` 绑定 `click`，在回调里将 open 置为 `false`（或 `null`）。触发器与菜单内部已 `stopPropagation`，避免误关。

## 图标与文案

- 菜单项图标可与知识库详情对齐：使用导出的 `HOJO_CARD_MORE_DELETE_ICON_SRC` 等常量，避免各处硬编码 OSS 路径碎片。
- 所有用户可见字符串走 **i18n**，六语覆盖见 `references/i18n.md`。

## 自检

- 行内「更多」未再手写一套 `position`/`backdrop-filter` 菜单，优先复用本组件。
- 受控状态与 document 关闭逻辑成对出现；多行列表不会多实例同时展开（或产品明确要求除外）。
- `triggerAriaLabel` 已传；危险操作用 `danger` 且通常置底。

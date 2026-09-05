# CustomButton 组件

自定义按钮组件，基于 Antd Button 封装。

## 设计原则

- ✅ **内容自适应**：按钮根据内容和 padding 自动计算大小，无需强制指定宽高
- ✅ **灵活控制**：支持通过 `style` 属性自定义宽高、flex 等样式
- ✅ **样式关注点**：按钮关注背景色、圆角和内边距，其他样式可由外部控制
- ✅ **交互状态稳定**：hover/active/focus 状态不改变样式，保持视觉一致性
- ✅ **无波纹效果**：完全禁用 antd 默认的点击波纹动画，提供纯净的交互体验

## Props 接口

```typescript
interface ICustomButtonProps {
  /** 按钮文字 */
  children: React.ReactNode;
  /** 点击事件 */
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** 是否禁用 */
  disabled?: boolean;
  /** 自定义样式（可选，用于覆盖默认样式） */
  style?: React.CSSProperties;
  /** 自定义类名 */
  className?: string;
  /** 按钮样式变体：'default' | 'white' | 'muted' | 'disabled' */
  variant?: 'default' | 'white' | 'muted' | 'disabled';
  /** 按钮尺寸：'small' | 'large' | 'xlarge' */
  size?: 'small' | 'large' | 'xlarge';
}
```

## 样式变体

### default - 黑色按钮

- 背景色：`var(--text-primary)` (黑色)
- 文字色：`var(--text-inverse)` (白色)
- 圆角：`16px`
- 内边距：`10px 22px` (默认)
- 无边框

### muted - 次级灰底按钮

- 背景色：`var(--text-secondary)`
- 文字色：`var(--text-inverse)`
- 用于导出数据邮箱页主操作等场景

### white - 白色按钮（描边按钮）

- 背景色：`transparent` (透明)
- 边框：`1px solid var(--text-primary)` (黑色边框)
- 文字色：`var(--text-primary)` (黑色)
- 圆角：`16px`
- 内边距：`10px 22px` (默认)

## 尺寸选项

通过 `size` 属性可以快速设置按钮高度：

| 尺寸     | 高度                     | 内边距              | 适用场景               |
| -------- | ------------------------ | ------------------- | ---------------------- |
| `small`  | 28px                     | 5px 16px            | 紧凑布局、次要操作     |
| 默认未传 | 使用 `large`             | —                   | —                      |
| `large`  | 44px                     | 12px 24px           | 主要操作、强调按钮     |
| `xlarge` | `var(--size-comph-m)` 52px | 0 `var(--space-elements-l)` | 表单主按钮（如导出） |

**注意**：也可以通过 `style={{ height: '32px' }}` 自定义任意高度。

## 使用示例

### 基础使用

```tsx
import CustomButton from '@/components/ui/HojoButton';

// 默认按钮（自适应）
<CustomButton onClick={handleClick}>
  确认
</CustomButton>

// 小按钮（28px）
<CustomButton size="small" onClick={handleClick}>
  取消
</CustomButton>

// 大按钮（44px）
<CustomButton size="large" onClick={handleClick}>
  提交
</CustomButton>

// 自定义高度
<CustomButton style={{ height: '36px' }} onClick={handleClick}>
  自定义
</CustomButton>
```

### 不同尺寸示例

```tsx
// 小按钮 - 适合紧凑布局
<CustomButton size="small" variant="white">
  取消
</CustomButton>

// 默认按钮 - 常规使用
<CustomButton variant="default">
  确认
</CustomButton>

// 大按钮 - 强调主要操作
<CustomButton size="large" variant="default">
  立即购买
</CustomButton>
```

### Flex 布局

```tsx
// 等宽按钮组
<div style={{ display: 'flex', gap: '12px' }}>
  <CustomButton variant="white" style={{ flex: 1 }}>
    取消
  </CustomButton>
  <CustomButton variant="default" style={{ flex: 1 }}>
    确认
  </CustomButton>
</div>

// 不同尺寸的按钮组
<div style={{ display: 'flex', gap: '12px' }}>
  <CustomButton size="small" variant="white" style={{ flex: 1 }}>
    取消
  </CustomButton>
  <CustomButton size="large" variant="default" style={{ flex: 1 }}>
    确认
  </CustomButton>
</div>
```

### 在卡片中使用

```tsx
// ArchiveReminderCard 组件中的示例
<div className={s.actions}>
  <CustomButton
    onClick={handleSkipArchive}
    variant="white"
    style={{
      flex: 1,
      border: '1px solid var(--divider-list)', // 可以覆盖默认边框颜色
    }}
  >
    本次不归档
  </CustomButton>
  <CustomButton onClick={handleViewDetails} variant="default" style={{ flex: 1 }}>
    查看详情
  </CustomButton>
</div>
```

### 全宽按钮

```tsx
<CustomButton variant="default" style={{ width: '100%' }}>
  提交
</CustomButton>
```

### 禁用状态

```tsx
<CustomButton disabled>
  已禁用
</CustomButton>

// 或指定宽度
<CustomButton disabled style={{ width: '120px' }}>
  已禁用
</CustomButton>
```

## 样式覆盖

如需覆盖按钮的默认样式，可以通过 `style` 或 `className` 属性：

```tsx
// 通过 style 覆盖
<CustomButton
  variant="white"
  style={{
    width: '100px',
    padding: '12px 30px', // 覆盖默认 padding
    borderColor: 'red', // 覆盖边框颜色
    borderRadius: '8px', // 覆盖圆角
  }}
>
  自定义样式
</CustomButton>

// 通过 className 覆盖
<CustomButton className={s.myCustomButton}>
  自定义类名
</CustomButton>
```

## 注意事项

1. **尺寸选项**：
   - 不指定 `size`：按钮根据内容和 padding 自适应
   - `size="small"`：固定高度 28px
   - `size="large"`：固定高度 44px
   - `style={{ height: 'Xpx' }}`：自定义任意高度
2. **灵活控制**：可通过 `style` 属性覆盖任何默认样式
3. **文字居中**：按钮内容会自动居中显示
4. **交互状态**：hover/active/focus 状态不会改变按钮样式，如需交互反馈，请在外部处理
5. **字体样式**：按钮默认使用 `cnHeadlineMs`（Regular 16）字体类
6. **无波纹动画**：已完全禁用 antd 的点击波纹效果（包括 `.ant-wave`、`.ant-click-animating-node`、`::after` 伪元素）

## 最佳实践

### 推荐做法 ✅

```tsx
// 小按钮 - 用于次要操作、紧凑布局
<CustomButton size="small">取消</CustomButton>

// 默认按钮 - 用于常规操作
<CustomButton>确认</CustomButton>

// 大按钮 - 用于主要操作、强调重点
<CustomButton size="large">立即购买</CustomButton>

// 使用 flex 布局
<div style={{ display: 'flex', gap: '12px' }}>
  <CustomButton size="small" variant="white" style={{ flex: 1 }}>取消</CustomButton>
  <CustomButton size="large" variant="default" style={{ flex: 1 }}>确认</CustomButton>
</div>

// 全宽按钮
<CustomButton size="large" style={{ width: '100%' }}>提交</CustomButton>

// 自定义高度
<CustomButton style={{ height: '36px' }}>自定义</CustomButton>
```

### 常见场景 📌

```tsx
// 对话框按钮组（常规尺寸）
<div style={{ display: 'flex', gap: '12px' }}>
  <CustomButton variant="white" style={{ flex: 1 }}>取消</CustomButton>
  <CustomButton variant="default" style={{ flex: 1 }}>确认</CustomButton>
</div>

// 对话框按钮组（大按钮强调）
<div style={{ display: 'flex', gap: '12px' }}>
  <CustomButton size="small" variant="white" style={{ flex: 1 }}>取消</CustomButton>
  <CustomButton size="large" variant="default" style={{ flex: 1 }}>确认删除</CustomButton>
</div>

// 表单提交按钮（大按钮）
<CustomButton size="large" variant="default" style={{ width: '100%' }}>
  登录
</CustomButton>

// 工具栏操作按钮（小按钮）
<div style={{ display: 'flex', gap: '8px' }}>
  <CustomButton size="small">编辑</CustomButton>
  <CustomButton size="small">删除</CustomButton>
  <CustomButton size="small">分享</CustomButton>
</div>

// 卡片操作按钮（默认尺寸）
<CustomButton>查看详情</CustomButton>
```

### 尺寸选择指南 🎯

| 场景            | 推荐尺寸       | 说明                   |
| --------------- | -------------- | ---------------------- |
| 主要操作（CTA） | `large`        | 突出强调，引导用户点击 |
| 常规操作        | 默认           | 平衡的视觉效果         |
| 次要操作        | `small`        | 降低视觉权重           |
| 工具栏/列表     | `small`        | 节省空间，紧凑布局     |
| 表单提交        | `large`        | 增强操作感知           |
| 对话框确认      | 默认或 `large` | 根据重要程度选择       |

## 文件结构

```
CustomButton/
├── index.tsx              # 组件主文件
├── index.module.less      # 组件样式
└── README.md              # 使用说明
```

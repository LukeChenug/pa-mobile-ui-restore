# CustomButton Demo

CustomButton 组件的完整示例页面，展示了按钮在各种场景下的使用方式。

## 访问方式

在浏览器中访问：

```
/demos/customButton
```

## Demo 内容

### 1. 基础用法

- **default 变体**：黑色背景，白色文字
- **white 变体**：透明背景，黑色描边，黑色文字
- 点击计数器演示交互效果

### 2. 不同尺寸

- 小按钮 (100px × 32px)
- 中等按钮 (140px × 40px)
- 大按钮 (200px × 48px)
- 全宽按钮 (100% × 44px)

### 3. Flex 布局

- **等宽双按钮**：取消/确认的标准布局
- **不等宽按钮组**：固定宽度 + 弹性宽度
- **三按钮布局**：取消/保存草稿/提交

### 4. 禁用状态

- 禁用的 default 按钮
- 禁用的 white 按钮

### 5. 自定义样式

- 自定义圆角大小
- 自定义边框颜色
- 自定义背景色

### 6. 实际应用场景

- **对话框操作**：确认删除的场景
- **表单提交**：登录表单示例（带异步加载状态）
- **卡片操作**：知识库归档提醒卡片

### 7. 交互特性

- 演示按钮在 hover/active/focus 状态下保持样式一致

## 特色功能

1. **响应式设计**：所有示例都适配移动端和桌面端
2. **实时交互**：点击计数器和异步加载演示
3. **完整场景**：涵盖实际开发中的常见使用场景
4. **样式展示**：清晰展示两种按钮变体的差异

## 代码示例

每个示例都包含完整的代码实现，可以直接复制使用：

```tsx
// 基础用法
<CustomButton
  variant="default"
  style={{ width: '160px', height: '40px' }}
>
  Default Button
</CustomButton>

// Flex 布局
<div style={{ display: 'flex', gap: '12px' }}>
  <CustomButton variant="white" style={{ flex: 1, height: '40px' }}>
    取消
  </CustomButton>
  <CustomButton variant="default" style={{ flex: 1, height: '40px' }}>
    确认
  </CustomButton>
</div>

// 禁用状态
<CustomButton
  disabled
  variant="default"
  style={{ width: '160px', height: '40px' }}
>
  禁用按钮
</CustomButton>
```

## 学习要点

通过这个 Demo 可以学习到：

1. ✅ 如何正确使用 CustomButton 组件
2. ✅ 按钮尺寸由外部控制的设计理念
3. ✅ 如何使用 Flex 布局创建按钮组
4. ✅ 如何自定义按钮样式
5. ✅ 按钮在实际场景中的应用方式
6. ✅ 稳定的交互状态设计

## 文件结构

```
customButton/
├── index.tsx           # Demo 页面主文件
├── index.module.less   # Demo 页面样式
└── README.md           # 说明文档
```

## 相关组件

- `src/components/CustomButton/index.tsx` - CustomButton 组件源码
- `src/components/CustomButton/index.module.less` - CustomButton 样式
- `src/components/CustomButton/README.md` - CustomButton 使用文档

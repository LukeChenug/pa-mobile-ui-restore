# AI Loading 动态组件 - 实现方式与迁移指南

## 📋 概述

这是一个 AI 建议生成中的动态加载组件，包含：
- **动态图标**：金色球体 + 环绕彗星动画
- **文字提示**：带脉冲动画的加载文字

---

## 🏗️ 技术栈

### 核心依赖
- **React** 18.2.0+
- **motion/react** 12.24.10+ (或 framer-motion)
- **TypeScript** 4.9.5+

### 安装依赖
```bash
npm install motion react react-dom
# 或
npm install framer-motion react react-dom
```

---

## 📁 文件结构

```
src/
├── components/
│   └── AILoadingIcon/
│       ├── index.tsx          # 主组件
│       ├── index.module.less  # 样式文件
│       └── svgPaths.ts        # SVG 路径数据
└── pages/
    └── focus/
        └── schedule-detail-card/
            ├── index.tsx      # 使用示例
            └── index.module.less
```

---

## 🎨 组件实现

### 1. AILoadingIcon 组件 (`src/components/feature/AILoadingIcon/index.tsx`)

**核心功能：**
- 金色球体浮动动画
- 彗星环绕轨道动画（3D 效果）
- 彗星拖尾效果（多层渐变）

**主要参数：**
```typescript
interface AILoadingIconProps {
  size?: number; // 图标尺寸，默认 40px
}
```

**关键实现点：**
1. **轨道生成算法**：`generateOrbitPath()` - 生成椭圆轨道路径
2. **拖尾效果**：`createLaggedOrbit()` - 创建多层拖尾
3. **3D 深度效果**：通过 z-index 和 scale 模拟前后遮挡
4. **动画库**：使用 `motion/react` 的 `motion.div` 实现动画

### 2. SVG 路径数据 (`src/components/feature/AILoadingIcon/svgPaths.ts`)

包含金色球体和装饰元素的 SVG 路径数据。

### 3. 样式文件 (`src/components/feature/AILoadingIcon/index.module.less`)

- 容器定位和层级管理
- 金色球体样式
- 卫星/彗星样式
- z-index 层级控制（金色球 z-index: 100）

---

## 📝 使用方式

### 基础使用

```tsx
import AILoadingIcon from '@/components/feature/AILoadingIcon';

function MyComponent() {
  return (
    <div className={s.container}>
      <AILoadingIcon size={32} />
      <p className="loading-text">AI建议生成中</p>
    </div>
  );
}
```

### 完整示例（带文字和样式）

```tsx
import React from 'react';
import AILoadingIcon from '@/components/feature/AILoadingIcon';
import s from './index.module.less';

export default function AILoadingPage() {
  return (
    <div className={s.aiLoadingContainer}>
      <AILoadingIcon size={32} />
      <p className={`cnBodyS ${s.aiLoadingText}`}>AI建议生成中</p>
    </div>
  );
}
```

**样式配置：**
```less
.aiLoadingContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
}

.aiLoadingText {
  font-weight: 500;
  color: #997B1B;
  animation: textPulse 1.5s ease-in-out infinite;
}

@keyframes textPulse {
  0%, 100% {
    opacity: 0.8;
  }
  50% {
    opacity: 1;
  }
}
```

---

## 🔧 迁移步骤

### 步骤 1：复制组件文件

将以下文件复制到目标项目：

```
src/components/feature/AILoadingIcon/
├── index.tsx
├── index.module.less
└── svgPaths.ts
```

### 步骤 2：安装依赖

```bash
# 如果使用 motion/react
npm install motion

# 或使用 framer-motion（需要修改导入）
npm install framer-motion
```

**注意**：如果使用 `framer-motion`，需要修改导入：
```typescript
// 原代码
import { motion } from 'motion/react';

// 改为
import { motion } from 'framer-motion';
```

### 步骤 3：调整路径别名（如需要）

如果目标项目没有 `@/` 别名，需要：
1. 修改 `index.tsx` 中的导入路径
2. 或配置路径别名

### 步骤 4：样式适配

检查以下样式是否需要调整：
- **Less 模块化**：确保项目支持 CSS Modules
- **字体 Token**：`cnBodyS` 需要替换为目标项目的字体类名，或使用自定义样式

### 步骤 5：测试动画

确保动画库正常工作：
```bash
npm run start
```

---

## ⚙️ 配置参数

### 图标尺寸
```tsx
<AILoadingIcon size={32} />  // 32px
<AILoadingIcon size={40} />  // 40px（默认）
<AILoadingIcon size={48} />  // 48px
```

### 轨道参数（在 `index.tsx` 中调整）

```typescript
// 当前配置
const mainOrbit = useMemo(() => generateOrbitPath(
  14,  // 长轴
  6,   // 短轴
  45,  // 旋转角度
  80   // 路径点数
), []);
```

### 动画参数

**金色球浮动：**
- 持续时间：3秒
- 浮动幅度：±1.2px
- 缓动函数：自定义贝塞尔曲线

**彗星环绕：**
- 持续时间：2秒
- 轨道：椭圆（长轴14，短轴6，角度45°）
- 拖尾层数：6层

**文字脉冲：**
- 持续时间：1.5秒
- 透明度：80% - 100%

---

## 🎯 关键实现细节

### 1. 3D 深度效果

通过 `z-index` 和 `scale` 模拟 3D 效果：
- 金色球：`z-index: 100`（最上层）
- 彗星前面：`z-index: 90`
- 彗星后面：`z-index: 30`

### 2. 拖尾效果

使用多层卫星组件，每层：
- 延迟不同步数
- 透明度递减
- 尺寸递减
- 模糊度递增

### 3. 轨道计算

椭圆轨道通过参数方程计算：
```typescript
x = radiusMajor * cos(t) * cos(rotation) - radiusMinor * sin(t) * sin(rotation)
y = radiusMajor * cos(t) * sin(rotation) + radiusMinor * sin(t) * cos(rotation)
```

---

## 🐛 常见问题

### Q1: 动画不显示？
- 检查 `motion` 或 `framer-motion` 是否正确安装
- 确认导入路径正确

### Q2: 样式不生效？
- 确认 CSS Modules 配置正确
- 检查 Less 文件是否被正确编译

### Q3: 文字样式不对？
- 替换 `cnBodyS` 为目标项目的字体类名
- 或直接使用自定义样式覆盖

### Q4: 性能问题？
- 减少拖尾层数（当前6层）
- 降低轨道路径点数（当前80点）

---

## 📦 交付清单

### 必需文件
- [x] `src/components/feature/AILoadingIcon/index.tsx`
- [x] `src/components/feature/AILoadingIcon/index.module.less`
- [x] `src/components/feature/AILoadingIcon/svgPaths.ts`

### 依赖项
- [x] `motion` 或 `framer-motion`
- [x] `react` 18.2.0+
- [x] `react-dom` 18.2.0+

### 可选资源
- [ ] 背景 SVG：`/assets/motion/Color-bg.svg`（如需要）

---

## 📞 技术支持

如有问题，请检查：
1. 依赖版本是否匹配
2. 路径别名配置
3. CSS Modules 配置
4. 动画库导入方式

---

## 📄 版本信息

- **组件版本**：v1.0.0
- **最后更新**：2025-01-23
- **兼容性**：React 18+, TypeScript 4.9+

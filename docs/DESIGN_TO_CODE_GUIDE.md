# Figma MCP UI 还原效率提升指南 (Design-to-Code SOP)

本文档基于 `ScheduleDetailCard` 的还原实践，总结了一套提升 Figma MCP (Model Context Protocol) 还原效率、降低后期“UI 微调 (Vibe Coding)”成本的最佳实践。

核心理念：**代码质量的上限取决于设计稿的结构化程度。**

---

## 1. 设计侧规范 (Design Ready)

在 Figma 设计阶段遵循以下规范，可减少开发阶段 90% 的样式修正工作。

### 1.1 布局与结构 (Crucial)
*   **必须使用 Auto Layout**: 
    *   **原则**: 拒绝 Group，拥抱 Frame + Auto Layout。
    *   **收益**: MCP 能识别 Auto Layout 并直接生成 `flex` / `grid` + `gap` 代码，而非 `absolute` + `top/left` 硬坐标。调整间距只需改一个数值，无需重算所有元素坐标。
    *   **示例**: 卡片容器、列表项、导航栏均应为 Auto Layout。
*   **图层命名语义化**:
    *   **原则**: 避免 `Frame 123`, `Rectangle 45`。
    *   **命名规范**: 使用 `Header`, `CardContainer`, `Btn_Submit`, `Icon_Close`。
    *   **收益**: AI 会将图层名转换为组件名、类名或注释，极大提升代码可读性。

### 1.2 样式与 Token (Tokenization)
*   **使用 Color Styles**:
    *   **原则**: 颜色必须绑定 Figma 的 Color Styles (如 `primary`, `neutral-100`)，**严禁使用 Hex 硬编码**。
    *   **收益**: AI 读取时能识别 Style Name，直接映射为 Tailwind Token (如 `text-primary`)，省去后期查找替换 Hex 值的繁琐工作。
*   **组件化图标**:
    *   **原则**: 图标应做成 Component 或 Instance。
    *   **收益**: 避免生成一堆杂乱的 SVG `<path>` 代码。AI 更倾向于将其视为一个整体资源进行处理。

---

## 2. 研发侧 Prompt 策略 (Prompt Engineering)

在使用 Cursor/MCP 生成代码时，提供准确的上下文是关键。

### 2.1 预设上下文 (Context Injection)
在生成代码前，先向 AI 投喂项目的配置信息：
> "请基于以下技术栈还原设计：
> 1.  **框架**: React + Tailwind CSS
> 2.  **Token 配置**: (附上 `theme-token.light.less` 或 `tailwind.config.js` 内容)
> 3.  **规则**: 颜色必须严格使用上述 Token，禁止使用 Hex 硬编码。"

### 2.2 资源处理指令
> "遇到图标或复杂插图时：
> 1.  不要直接生成内联 SVG 代码。
> 2.  假设资源已导出并存放在 `@/assets/images/[LayerName].svg`。
> 3.  代码中请直接 Import 并使用 `<img>` 标签引用。"

### 2.3 布局偏好
> "请优先使用 Flexbox (Auto Layout) 实现布局。只有在设计稿明确使用悬浮/叠加效果时，才使用 Absolute Positioning。"

---

## 3. 资源本地化工作流

1.  **Figma 导出**: 选中所有图标/图片层，按图层名批量导出为 SVG/PNG。
2.  **批量优化**: 使用 SVGO 等工具压缩资源。
3.  **放置**: 放入 `src/assets/images`。
4.  **生成**: 让 AI 直接引用这些文件名。

---

## 4. 效率对比复盘

| 维度 | 传统模式 (Vibe Coding) | 优化模式 (Engineering Ready) |
| :--- | :--- | :--- |
| **布局代码** | 大量 `absolute`, `top-[123px]` | `flex`, `flex-col`, `gap-4` |
| **样式调整** | 手动查找 Hex 替换为 Token | **生成即 Token**，无需修改 |
| **结构调整** | 牵一发而动全身 (需重算坐标) | 增删元素自动流式排版 |
| **资源处理** | 手动扣 SVG 代码，代码臃肿 | 引用本地文件，代码整洁 |
| **总耗时** | 4小时 (生成10% + 调试90%) | **1小时** (生成80% + 调试20%) |

---

## 5. 协作 Checklist (交付前自查)

- [ ] Figma 中主要容器是否已使用 Auto Layout？
- [ ] 颜色是否全部关联了 Color Styles？
- [ ] 图标是否已组件化或规范命名？
- [ ] 复杂背景图是否已分离为独立图层（方便导出）？
- [ ] 是否提供了 Token 映射表给开发？


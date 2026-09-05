# PA 图标库整理指南（实习生版）

## 你要做什么

在 Figma 里整理图标：命名规范化、做成组件（Component Set）、变体尺寸设置、Board 展示区排列。

**你不需要碰代码项目。** 整理好之后，同步到项目的工作由其他人完成。

---

## 快速开始

1. 确保你有 Figma 文件 **Hojo-Pa-Library** 的**编辑权限**（找设计 lead 要）
2. 在 Cursor 里打开项目，对话时输入 `@.ai/icon-organize.md`
3. 用中文告诉 AI 你要做什么

**示例对话**：
> "帮我检查图标库里命名不规范的组件"
> "把这 3 个新图标做成 Component Set"
> "Business 区域按 Gold 和 Gray 重新排列 Board"

---

## 命名规范速查

| 类型 | Component Set 命名 | 示例 |
|---|---|---|
| System 图标 | `icon/system-{name}` | `icon/system-close` |
| Business 图标 | `icon/business-{name}` | `icon/business-meeting` |
| Logo | `icon/business-logo-{name}` | `icon/business-logo-chatgpt` |

**规则**：全小写、短横线分词、不含空格/大写/中文/下划线。

---

## 变体（Variants）速查

**图标类**（常规 system / business 图标）：
- 标准 4 个尺寸：`Size=16`, `Size=20`, `Size=24`, `Size=32`
- 带状态的额外加：`State=checked` / `State=unchecked`

**插画/状态图类**（大尺寸图形）：
- 尺寸不固定，可能只有一个（如 `Size=80`）
- 不需要强制做 4 个变体，按实际需要来

**通用规则**：
- 变体 frame 尺寸 = Size 值（Size=24 → 24×24 的 frame）
- 命名必须是 `Size=数字`，不能是 `Size=Size2` 之类的

---

## 注意事项

- ❌ **不要**删除已有组件（可能有外部引用）
- ❌ **不要**改变图标的视觉内容（渐变、颜色、噪点是设计决策，不是整理的事）
- ❌ **不要**在 Board 中放 Component Set 本体，放 instance（Size=24 变体）
- ⚠️ 不确定的时候**问设计 lead**，不要猜着改

---

## AI 工具需要什么

AI 需要有 **Figma MCP 集成**才能直接操作 Figma。如果没有：
- AI 会告诉你具体的手动操作步骤
- 你按步骤在 Figma 里手动执行就行

---

## 出问题了找谁

| 问题 | 找谁 |
|---|---|
| 不确定图标该归哪个类别 | 设计 lead |
| AI 操作报错 | 看 `.ai/icon-organize.md` 里的"NEVER 清单" |
| Figma 文件没有编辑权限 | 设计 lead 加权限 |

---
name: icon-organize
description: "Figma 图标库整理。命名规范化、Component Set 创建、变体尺寸校验、Board 展示区同步、说明文档更新。当用户需要在 Figma 中整理图标、创建图标组件、检查图标库规范性、或同步 Board 展示区时使用。不涉及项目代码。"
user-invocable: true
args:
  - name: scope
    description: "操作范围：audit（只检查不改）、fix（单图归档）、batch（批量归档）、board-repair（Board 补漏）。不传则交互式询问。"
    required: false
---

# icon-organize

在 Figma 中整理图标库，并自动同步 Board 展示区和说明文档。操作对象是 **Figma 文件本身**，不涉及项目代码。

## 前置条件

1. **确认 Figma 文件**：问用户要操作的节点 Figma 链接（右键节点 → Copy link）。
2. **确认操作权限**：需要 Figma MCP 工具（`use_figma` / `get_metadata`）。如无 Figma 集成，改为输出手动步骤。
3. **确认操作范围**：audit / fix / batch / board-repair。

---

## 命名规范

### Component Set 命名

- 格式：`icon/{category}-{name}`
- category：`system` / `business`（含品牌 Logo 子分类） / `illust`
- 示例：`icon/system-close`、`icon/business-meeting`、`icon/business-logo-claude`、`icon/illust-empty-chat`

**通用规则**：全小写 kebab-case，不含空格 / 大写 / 中文 / 下划线

### 变体（Variants）

**system / business 常规图标**：
- 标准配置：`Size=16`, `Size=20`, `Size=24`, `Size=32`
- 带状态：额外加 `State` 属性，如 `Size=24, State=checked`

**illust 插画类**：
- 尺寸不固定（如 `Size=40/60/80/100`，或只有单个尺寸）
- 不强制要求多尺寸变体，由设计师决定

**通用规则**：
- 每个变体的 frame 尺寸必须等于 Size 值（Size=24 → 24×24）
- 变体命名格式必须是 `Size=数字`，不能是 `Size=Size2` 之类的垃圾值

---

## 如何获取节点 ID

所有操作通过 Figma 链接传入，AI 自动从 URL 的 `node-id` 参数解析节点 ID，无需手动查找：

```
figma.com/design/<fileKey>/<file-name>?node-id=2888-2380
→ nodeId = 2888:2380   （横线 `-` 换成冒号 `:`）
```

- **源节点**：用户提供的待归档设计稿 / 单个图标 / 批量选区链接
- **Component 库 Section**：Component Set 应归档到的目标区域（用户给链接，或从文件内 `Icon` 页 / 组件库 Section 定位）
- **Board 展示区**：`PA Business Icons / Board` 等展示 Frame（用户给链接，或从约定 Board 节点定位）

解析后先用 `getNodeByIdAsync` 确认节点类型（FRAME / COMPONENT / COMPONENT_SET / SECTION），再决定 fix / batch 的具体动作。

---

## Figma 文件结构（约定）

| 区域 | 用途 |
|------|------|
| Component 库 Section | 存放 `icon/{category}-{name}` Component Set 本体 |
| Board 展示区 | 每个图标一个 `item/{category}-{name}` 展示条目（放 instance，不放 Component Set） |
| 说明文档 Frame | 命名规范、使用说明等静态文档（结构变更时同步更新） |
| Changelog Frame | `3418:2242`，记录每次归档 / 补漏操作日志 |

Board item 结构：

```
item/{category}-{name}  (300×64 Frame)
├── preview/  (64×64, 白底, 1px #D1D9E3 边框, 16px 圆角)
│   └── icon instance (Size=24 变体, 居中 x=20 y=20)
└── text/  (220×35, x=80 y=14.5)
    ├── 语义名 (Inter Medium 13px, #1A1A1A)
    └── 文件名 (Inter Regular 11px, #737373)
```

排列顺序：
- System：字母顺序
- Business：先 Gold 区域，再 Gray 区域，各自字母顺序
- Logo：放在 Business 末尾

---

## Changelog 自动写入

**Changelog Frame ID：`3418:2242`**

P1 / P2 / P3 / P4 每次执行完成后，执行以下写入操作：

1. 找到 Frame `3418:2242` 内的 `_TableSection` 子节点
2. 在第一个 `_LogRow` 前 `insertChild` 插入新行
3. 行内容：
   - **日期**：执行当天（YYYY-MM-DD）
   - **设计师名**：从 Prompt 会话读取；若未提供，填 `AI Auto-log`
   - **操作类型徽章**：fix=绿 / batch=蓝 / cat=紫 / repair=橙
   - **变更内容**：本次操作的图标名称和数量摘要
4. 同步更新顶部 Stats「本月变更」数字 +1

> ⚠ P0 审计模式不写入 Changelog

**模式与优先级对照**：

| 优先级 | scope | Changelog 徽章 |
|--------|-------|----------------|
| P0 | audit | 不写入 |
| P1 | fix | 绿 |
| P2 | batch | 蓝 |
| P3 | cat（说明文档 / 分类卡片更新） | 紫 |
| P4 | board-repair | 橙（repair） |

---

## 操作流程

### 模式 A：审计（audit）

**输入**：目标 Section 的 Figma 链接

扫描该 Section 下所有 Component Set，输出只读报告：

1. 命名不符合 `icon/{category}-{name}` 格式（列出实际名称）
2. 变体命名非 `Size=数字` 格式（如 `Size=Size2` 垃圾值）
3. 变体 frame 尺寸与 Size 值不匹配
4. 含多余 property（如 `Property 2=xxx`）

**遇到命名不明确的组件：停下来交互式询问用户，不猜测，不做任何修改。**

### 模式 B：单图归档（fix）

**输入**：
- 图标图层的 Figma 链接
- 类别：`business` / `system` / `illust`

1. 从链接解析节点 ID，校验命名是否符合 `icon/{category}-{name}` 规范
2. 创建变体（system/business 用 Size=16/20/24/32；illust 询问需要几个尺寸）
3. 用 `rescale()` 调整每个变体 frame 尺寸等于 Size 值（**不用 `resize()`**）
4. `combineAsVariants()` 合并：**必须在 page 根级别**（在 page 根创建 → 合并 → 移入 Section）
5. **同步 Board**：扫描已有 item 获取样式模板，按模板创建展示 item（放 Size=24 instance）
6. **更新说明文档**：在对应功能类别中追加展示卡片
7. **写入 Changelog**（见上方「Changelog 自动写入」）

### 模式 C：批量归档（batch）

**输入**：
- 草稿 Section 的 Figma 链接
- 类别：`business` / `system` / `illust`

1. 从链接解析 Section ID，列出其下所有未创建 Component Set 的图层
2. 批量校验命名，不规范的**停下来逐一询问用户确认**后再继续
3. 批量创建 Component Set（rescale 对齐尺寸，combineAsVariants 在 page 根操作后移入 Section）
4. 按功能关键词自动推断分类（如 `focus-`、`logo-`、`tab-`），遇到歧义询问用户
5. **批量同步 Board**：扫描已有 item 模板，为所有新增图标创建展示 item
6. **批量更新说明文档**：按类别追加新增图标卡片
7. **写入 Changelog**（见上方「Changelog 自动写入」）

### 模式 D：Board 补漏修复（board-repair）

**输入**：
- Board Section 的 Figma 链接
- 图标 Component Section 的 Figma 链接

1. 解析两个 Section ID，扫描 Component Section 中的所有 Component Set
2. 对比 Board Section，找出缺失的 item
3. 扫描已有 item 获取样式模板
4. 为缺失图标按模板创建展示 item（放 Size=24 instance）
5. 输出报告：新增 N 个 / 已存在 N 个 / 孤立 item N 个
6. **写入 Changelog**（见上方「Changelog 自动写入」）

---

## 说明文档更新

以下情况需同步 Figma 内说明文档或项目 `.ai/` 参考文档：

| 触发条件 | 更新内容 |
|----------|----------|
| 新增 category 或命名规则变更 | Figma 说明 Frame + `pa-omni-ui/.ai/reference/figma-naming-rules.md` |
| Board 区域结构调整 | Figma 说明 Frame 中的 Board 结构示意 |
| 新增批量归档流程约定 | `pa-omni-ui/.ai/icon-organize.md`（与本 Skill 保持同步） |

**原则**：Figma 说明文档面向设计师；`.ai/` 文档面向 AI 协作。两者命名规范应一致，但不重复维护无关细节。

---

## 任务收尾：逐步校验与汇报

**每次任务执行完毕后，必须按当前 scope 对应流程的步骤顺序，逐步 check 完成情况，再向用户汇报。** 不可只报「已完成」而跳过逐步核对。

### 通用规则

1. **逐步对照**：按「操作流程」中该模式的步骤 1→N，逐步确认是否完成；未完成或跳过的步骤必须说明原因。
2. **可验证才打 ✓**：优先用 Figma 读回（节点存在、命名、尺寸、instance 类型）验证，不要仅凭「已执行脚本」标记完成。
3. **汇报格式**：使用下方「完成后输出」模板；每一步对应一行 `✓` / `✗` / `—`（不适用）。
4. **P0 audit**：只汇报检查项与问题清单，不写 Changelog，不做任何修改。

### 各 scope 必查项

| scope | 逐步 check 清单 |
|-------|-----------------|
| **audit** | ① 命名规范 ② 变体命名 ③ frame 尺寸 ④ 多余 property |
| **fix** | ① 节点解析与命名 ② 变体创建 ③ rescale 尺寸 ④ combineAsVariants + 移入 Section ⑤ Board item ⑥ 说明文档卡片 ⑦ Changelog |
| **batch** | ① Section 解析与图层清单 ② 命名校验 ③ 批量 Component Set ④ 分类推断 ⑤ 批量 Board ⑥ 批量说明文档 ⑦ Changelog |
| **board-repair** | ① 双 Section 解析 ② Component Set 扫描 ③ 缺失对比 ④ 模板扫描 ⑤ 补建 item ⑥ 统计报告 ⑦ Changelog |

### 汇报示例（fix）

```
[整理完成] scope: fix · icon/business-focus-running

步骤校验：
  ✓ 1. 节点解析与命名校验
  ✓ 2. 变体 Size=16/20/24/32 已创建
  ✓ 3. rescale 尺寸对齐
  ✓ 4. Component Set 已合并并移入 Section（1471:6213）
  ✓ 5. Board item 已创建（Size=24 instance）
  ✓ 6. 说明文档卡片已追加
  ✓ 7. Changelog 已写入（3418:2242）

汇总：Component Set 1 · Board item 1 · 说明文档 1 · Changelog 1
⚠ 需人工确认：0
```

---

## 完成后输出

```
[整理完成] scope: {fix|batch|board-repair|audit}
  ✓ Component Set 新建/更新: N 个
  ✓ Board item 新增/修正: N 个
  ✓ 说明文档更新: N 处
  ✓ Changelog 已写入: {是 | P0 跳过}
  ⚠ 需要人工确认: N 个（原因）

--- board-repair 附加 ---
  新增: N 个 | 已存在: N 个 | 孤立 item: N 个

--- audit 附加（只读，无 Changelog）---
  命名不规范: N 个
  变体命名错误: N 个
  尺寸不匹配: N 个
  多余 property: N 个
```

---

## NEVER 清单

- ❌ 删除已有 Component Set（可能有外部引用）→ ✅ 只重命名 / 修正 / 补建
- ❌ 改变已有图标的视觉内容（渐变、噪点、颜色等是设计师的事）→ ✅ 只改命名 / 尺寸 / 结构
- ❌ 在 Board 中放 Component Set 本体 → ✅ 放 instance
- ❌ Logo 类用 SVG → ✅ Logo 用 PNG @2x
- ❌ 用 `resize()` 改尺寸 → ✅ 用 `rescale()`
- ❌ 强制所有组件必须 4 个尺寸变体 → ✅ 问用户需要几个
- ❌ 帮设计师做设计决策（选渐变色、调噪点参数）→ ✅ 只做结构性整理
- ❌ 猜测未命名组件的类别或语义名 → ✅ 交互式询问用户

---

## 在不同 AI 工具中使用

| 工具 | 如何引用 |
|------|----------|
| Claude Code | `/icon-organize` |
| Cursor | `@icon-organize`（`.cursor/skills/icon-organize`）或 `@pa-omni-ui/.ai/icon-organize.md` |
| Copilot Chat | `#file:pa-omni-ui/.ai/icon-organize.md` |
| 其他 | 把本文件内容粘贴到对话上下文中 |

**前提**：AI 工具需要有 Figma MCP 集成或 Figma 插件 API 访问能力。

**项目内 SOP 副本**：`pa-omni-ui/.ai/icon-organize.md`（与本文档保持同步）

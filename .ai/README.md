# 图标库 AI 协作指南（实习生版）

## 这是什么

项目里有一套 AI 能读懂的"操作手册"（`.ai/` 目录），让 AI 帮你自动完成图标相关的重复工作。

你不需要记命令，只需要把文档喂给 AI，告诉它你要做什么。

---

## 两个文档，两个场景

| 文档 | 场景 | 一句话说明 |
|---|---|---|
| `.ai/icon-organize.md` | 在 Figma 里整理图标 | 命名修正、变体尺寸、Board 排列、噪点统一 |
| `.ai/icon-sync.md` | 把 Figma 图标同步到项目代码 | 导出 SVG/PNG → 放到项目里 → 更新注册表 |

**流程关系**：
```
设计师画图标 → [icon-organize] → Figma 规范化 → [icon-sync] → 项目代码
```

---

## 快速开始（5 分钟）

### 第 1 步：环境准备

```bash
# 克隆项目
git clone <仓库地址>
cd pa-omni-ui

# 生成 Figma Token（只需要一次）
# 1. 打开 https://www.figma.com/settings/security
# 2. Personal access tokens → Generate new token
# 3. 权限勾 "File content: Read-only"
# 4. 复制 figd_xxxxxx（只显示一次！存好）

# 写入环境变量
echo 'export FIGMA_TOKEN=figd_你的token' >> ~/.zshrc
source ~/.zshrc
```

### 第 2 步：让 AI 读文档

根据你用的 AI 工具：

| 工具 | 怎么做 |
|---|---|
| **Cursor** | 对话里 `@icon-sync` / `@icon-organize`（项目 `.cursor/skills/`），或 `@pa-omni-ui/.ai/icon-sync.md` |
| Claude Code | 输入 `/icon-sync` 或 `/icon-organize`（需本机 `~/.claude/skills/` 也有同名 Skill，或 `@` 项目 SOP） |
| GitHub Copilot | 输入 `#file:pa-omni-ui/.ai/icon-sync.md` |
| 其他 AI | 打开对应 .md 文件，复制全部内容粘贴给 AI |

### 第 3 步：告诉 AI 你要做什么

AI 读完文档后，用自然语言说你的需求就行：

**场景 A：整理 Figma 图标库**
> "帮我检查图标库里有没有命名不规范的 Component Set"
> "把新画的 3 个图标做成组件入库"
> "Business 区域按 Gold 和 Gray 重新排列"

**场景 B：同步到项目**
> "整批同步所有图标到项目"
> "只同步这 2 个新图标"（给 Figma 链接）
> "检查一下 Figma 和项目有没有不一致的地方"

---

## 日常速查

### 在代码里使用图标

```tsx
// System 图标（允许改颜色）
<HojoRemoteSvgIcon
  url="/assets/pa/icon/system/system-close.svg"
  color="var(--icon-primary)"
  style={{ fontSize: 24 }}
/>

// Business 图标（不要加 color！会破坏渐变）
<HojoRemoteSvgIcon
  url="/assets/pa/icon/business/business-meeting.svg"
  style={{ fontSize: 24 }}
/>

// Logo（品牌彩色 SVG，与 business 同目录，不要加 color）
<HojoRemoteSvgIcon
  url="/assets/pa/icon/business/business-logo-chatgpt.svg"
  style={{ fontSize: 32 }}
/>
```

### 图标文件在哪

```
public/assets/pa/icon/
├── system/      ← System 图标 SVG（可改色）
├── business/    ← Business 图标 SVG（有渐变，不能改色）
└── logo/        ← 第三方 Logo PNG
```

---

## 注意事项

- ❌ **不要**把 FIGMA_TOKEN 提交到 git
- ❌ **不要**给 business 图标加 `color` 属性（会把渐变覆盖成单色）
- ❌ **不要**手动改 SVG 文件名（必须和 Figma 命名一致）
- ❌ **不要**手动编辑注册表文件（让 AI 通过 icon-sync 流程更新）
- ⚠️ AI 说"FIGMA_TOKEN 为空"→ 重启你的编辑器

---

## 出问题了找谁

| 问题类型 | 找谁 |
|---|---|
| Figma 里图标命名/结构有问题 | 设计师 |
| 项目代码报错 | 前端研发 |
| AI 执行流程报错 | 看 `.ai/icon-sync.md` 或 `.ai/icon-organize.md` 里的"禁止事项"段落 |

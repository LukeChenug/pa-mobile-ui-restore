# Crspy App 设计系统 —— AI Agent UI 规范

> 实现时只引用 token 名；色值与数值权威见 §0 YAML。

---

## 0. Design Tokens

```yaml
version: v1.0
name: Crspy-Design-System-CN
source: Hojo-Pa-Library Figma 变量

# ── 颜色 ────────────────────────────────────────────────
colors:
  # 文字
  textPrimary:            "#2b2d28"   # 正文、标题 — 暖调近黑
  textSecondary:          "#959693"   # 描述、时间戳
  textBtDefault:          "#997b1b"   # 浅底品牌金 · §2.1
  textBtOnDark:           "#e0c46b"   # 深底品牌金 · §2.1
  textErrorDefault:       "#ef2727"   # 错误 / 警告 / 冲突文字
  textSuccessDefault:     "#00c659"   # 成功文字 / 正反馈标签
  textPrimaryDisabled:    "#cacac9"   # 禁用文字、占位符
  textInverse:            "#ffffff"   # 深底 / 深色 CTA 上的文字

  # 图标（仅 System 可改 Fill）
  iconPrimary:            "#2b2d28"   # 主图标
  iconSecondary:          "#959693"   # 次级图标（chevron 等）
  iconInverse:            "#ffffff"   # 深底反色图标

  # 背景
  backgroundDefault:      "#f4f4f4"   # 页面画布，唯一背景

  # 容器 / 表面
  containerPrimary:       "#ffffff"   # 卡片、输入、Sheet（非画布）
  containerSecondary:     "#2b2d280d" # 5% 中性弱底
  containerSecondaryHover: "#2b2d2833"# 20% hover
  containerBsDefault:     "#2b2d281a" # 10% 三级表面
  containerBtWeakDefault: "#edece1"   # chip/tag 小面积品牌弱底
  containerBpDefault:     "#2b2d28"   # 深色表面、CTA、置顶卡
  containerBpHover:       "#000000"   # 深色容器 hover
  containerErrorHover:    "#dc2727"   # 错误容器 hover

  # 边框
  borderDefault:          "#ffffff"   # 仅用户气泡描边
  borderWeakDefault:      "#2b2d281a" # 白卡描边、分割线
  borderBtWeakDefault:    "#e6e5d9"   # 品牌 chip/tag 描边

# ── 字体 ────────────────────────────────────────────────
typography:
  family:
    ui:        "Montserrat"
    aiVoice:   "JetBrains Mono"

  # 标题 — Montserrat，行高 1.3
  headlineMStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   28px
    fontWeight: 600
    lineHeight: 1.3
    use:        "首页 Hero、最大冲击力标题"
  headlineSStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   24px
    fontWeight: 600
    lineHeight: 1.3
    use:        "稀疏页顶主标题（少见）"
  headlineCustom:
    fontFamily: "{typography.family.ui}"
    fontSize:   20px
    fontWeight: 600
    lineHeight: 1.3
    use:        "页面 / Sheet 主标题（默认）"
  headlineMsStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   16px
    fontWeight: 600
    lineHeight: 1.3
    use:        "Nav 标题、模块/卡片标题"
  headlineMs:
    fontFamily: "{typography.family.ui}"
    fontSize:   16px
    fontWeight: 400
    lineHeight: 1.3
    use:        "16px 常规标题"
  headlineXsStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   14px
    fontWeight: 600
    lineHeight: 1.3
    use:        "卡片 / 任务标题"
  headlineXxsStrong:
    fontFamily: "{typography.family.ui}"
    fontSize:   12px
    fontWeight: 600
    lineHeight: 1.3
    use:        "小标题、chip"

  # 正文 — Montserrat Regular
  bodyXl:
    fontFamily: "{typography.family.ui}"
    fontSize:   20px
    fontWeight: 400
    lineHeight: 1.6
    use:        "大号正文"
  bodyL:
    fontFamily: "{typography.family.ui}"
    fontSize:   16px
    fontWeight: 400
    lineHeight: 1.6
    use:        "长段落"
  bodyM:
    fontFamily: "{typography.family.ui}"
    fontSize:   14px
    fontWeight: 400
    lineHeight: 1.6
    use:        "卡片正文、描述"
  bodyS:
    fontFamily: "{typography.family.ui}"
    fontSize:   12px
    fontWeight: 400
    lineHeight: 1.3
    use:        "辅助、时间戳"
  bodyXs:
    fontFamily: "{typography.family.ui}"
    fontSize:   10px
    fontWeight: 400
    lineHeight: 1.3
    use:        "Tab 标签、微注释"

  # AI 语音 — JetBrains Mono Medium，行高 1.3
  aiHeadlineXsStrong:
    fontFamily: "{typography.family.aiVoice}"
    fontSize:   14px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.02em
    use:        "AI 语音（大）"
  aiHeadlineXxs:
    fontFamily: "{typography.family.aiVoice}"
    fontSize:   12px
    fontWeight: 500
    lineHeight: 1.3
    use:        "建议卡开场白"

# ── 间距 ────────────────────────────────────────────────
spacing:
  base: 4px
  scale:
    xs:   4px
    sm:   8px
    md:   12px
    lg:   16px
    xl:   20px
    xxl:  24px
  # 语义化常用间距
  iconTextInline:    4px
  iconTextStacked:   8px
  inComponent:       8px
  cardRow:           10px
  cardGap:           10px
  cardPadding:       16px
  cardPaddingLarge:  20px
  pageInset:         20px
  sectionGap:        24px

# ── 圆角 ────────────────────────────────────────────────
radius:
  comp2:  4px   # tag、微标记
  comp0:  8px   # buttonXs、Apply、描边 chip
  comp1:  10px  # buttonM/S、chat input（非内容卡片）
  card:   16px  # 内容卡片、建议卡、功能卡、Agent 列表、主输入入口
  sheet:  20px  # Sheet、模态
  pill:   100px # Tab Dock、Sheet Icon 导航

# ── 深度 / 层级 ─────────────────────────────────────────
# Crspy 没有阴影。所有层级只靠表面色差 + 1px 边框建立。
elevation:
  l0:
    surface: "{colors.backgroundDefault}"
    border: none
    use: "画布"
  l1:
    surface: "{colors.containerPrimary}"
    border: "1px solid {colors.borderWeakDefault}"
    use: "卡片"
  l2:
    surface: "{colors.containerPrimary}"
    border: "1px solid {colors.borderWeakDefault}"
    overlay: "{colors.containerBpDefault} @ 30%"
    use: "居中对话框、确认弹窗 —— 必须铺蒙层"
  l3:
    surface: "{colors.containerPrimary}"
    border: "1px solid {colors.borderWeakDefault}"
    overlay: "{colors.containerBpDefault} @ 30%"
    use: "模态底 Sheet —— 必须铺蒙层；顶圆角 {radius.sheet}。不含页面内常驻对话输入条"
  dark:
    surface: "{colors.containerBpDefault}"
    border: none
    use: "沉浸页、置顶卡"

# ── 布局尺寸 ────────────────────────────────────────────
layout:
  canvasWidth: 402px      # iPhone 16/17 Pro 参考宽度
  statusBar:   47px       # 含系统顶栏
  navBar:      44px
  tabArea:     80px       # 含 34px Home 指示条
  homeIndicator: 34px
  tabDockHeight: 46px

# ── 预览框 ────────────────────
previewFrame:
  width:         402px    # 同 layout.canvasWidth
  borderRadius:  0        # 直角外壳，不做手机圆角 mockup
  boxShadow:     none     # 预览框不加投影
  scope:         "preview/index.html 外壳 + *-ai-test.html 根容器 .phone"
  note:          "下列规则只约束预览呈现，不影响产品内 radius.* / elevation.*"
```

**预览框约定**（生成时必读，与 §0 产品 token 无关）：

- 画布宽 **402px**，与 `{layout.canvasWidth}` 一致
- 根容器 `.phone` / `.phone-frame`：**直角**（`border-radius: 0`），**无 `box-shadow`**
- 不要用圆角手机壳、设备 mockup、外圈投影包装页面

**Token 使用规则**

- 文字用 `text*`，图标用 `icon*`（着色与选用见 §4.6）
- `backgroundDefault` 仅整页铺底；白色块面一律 `containerPrimary`
- 8 位 hex 末两位为 alpha 透明度：`0d`≈5% · `1a`≈10% · `33`≈20%
- 通过路径引用 token，例如 `{colors.textPrimary}`、`{typography.bodyM.fontSize}`、`{spacing.cardPadding}`、`{radius.comp1}`

---

## 1. 视觉主题与氛围

Crspy 像一位安静高效的私人助理——暖灰画布上的白卡浮层，层级只靠色差与 1px 弱边框建立，没有阴影。标志性手法是**双档品牌金**：浅底 `{colors.textBtDefault}`、深底 `{colors.textBtOnDark}`，只在 AI 说话、做事、呈现状态时点亮，一屏 ≤3 处，替代冷蓝「科技感」。沉浸功能页整屏 `{colors.containerBpDefault}`，形成「亮态浏览 / 暗态专注」的双基调。

**核心特征**

- 画布 `{colors.backgroundDefault}`（暖橄榄灰，禁用 f1/f2/f3 近似冷灰）
- 白卡 `{colors.containerPrimary}` + `{colors.borderWeakDefault}`，只用边框，不用阴影
- 品牌金按背景分档（§2.1）；主文字 `{colors.textPrimary}` 近黑暖橄榄调
- 中英文 UI 统一 `{typography.family.ui}`；**AI 主动语音**用 `{typography.family.aiVoice}`（`aiHeadline*`）
- Agent Rail（§4.5.1）：左侧 Agent 图标独立成轨，右侧内容缩进成列，区分 AI 身份与业务内容
- Agent、图标、装饰图形：§4.6

---

## 2. 色板与角色

> 与 §0 同名同值。实现时引用 `{colors.*}`。

### 文字 · 容器 · 边框 · 图标

| 类别 | Token | 用途 |
| --- | --- | --- |
| 主文字 | `{colors.textPrimary}` | 正文、标题 |
| 辅助文字 | `{colors.textSecondary}` | 描述、时间戳 |
| 禁用文字 | `{colors.textPrimaryDisabled}` | 禁用、占位符 |
| 反色文字 | `{colors.textInverse}` | 深底 / 深色 CTA |
| 品牌金 | `{colors.textBtDefault}` / `{colors.textBtOnDark}` | AI 标识与高亮 · §2.1 |
| 白块面 | `{colors.containerPrimary}` | 卡片、输入、Sheet（非画布） |
| 弱底 | `{colors.containerSecondary}` / `{colors.containerBsDefault}` | 卡内嵌、tag |
| 品牌弱底 | `{colors.containerBtWeakDefault}` | 小面积 chip/tag |
| 深底 | `{colors.containerBpDefault}` | 沉浸页、CTA、置顶卡 |
| 弱边框 | `{colors.borderWeakDefault}` | 白卡描边、分割线 |
| System 图标 | `{colors.iconPrimary}` / `{colors.iconSecondary}` / `{colors.iconInverse}` | §4.6 |

> Bt 弱底偏品牌 accent；次级容器偏中性嵌套。二者不互换。

### 2.1 品牌金规则

**含义**：标记 AI / Agent 的存在感，非通用装饰色。

| 背景 | Token |
| --- | --- |
| 浅 / 白卡 | `{colors.textBtDefault}` |
| 深底 | `{colors.textBtOnDark}` |

**适用**：Agent 名 · 主动/过程态文案 · GUI 状态字段 · AI 改动字段高亮 · 功能 pill · 关键数字 · 深底波形/时间戳

**禁止**

- 深浅底 token 混用
- AI 对话气泡正文用品牌金（用 `{colors.textPrimary}` / `{colors.textInverse}`）
- 非 AI 图表用金；CTA 填色用 `{colors.containerBpDefault}` 而非金色底

---

## 3. 字体规则

### 字体家族

- **{typography.family.ui}**：全部 UI 标题与正文（中英文统一）
- **{typography.family.aiVoice}**：`{typography.aiHeadline*}` —— AI 主动对用户说的话（配品牌金）

### 字阶（Figma 样式名 = token）

**标题 — {typography.family.ui}，行高 {typography.headlineMStrong.lineHeight}**

| Token | 字号 | 字重 | 用途 |
| --- | --- | --- | --- |
| `{typography.headlineMStrong}` | `{typography.headlineMStrong.fontSize}` | `{typography.headlineMStrong.fontWeight}` | 首页 Hero |
| `{typography.headlineSStrong}` | `{typography.headlineSStrong.fontSize}` | `{typography.headlineSStrong.fontWeight}` | 稀疏页顶主标题（少见） |
| `{typography.headlineCustom}` | `{typography.headlineCustom.fontSize}` | `{typography.headlineCustom.fontWeight}` | 页面 / Sheet 主标题（默认） |
| `{typography.headlineMsStrong}` | `{typography.headlineMsStrong.fontSize}` | `{typography.headlineMsStrong.fontWeight}` | Nav 标题、模块/卡片标题 |
| `{typography.headlineMs}` | `{typography.headlineMs.fontSize}` | `{typography.headlineMs.fontWeight}` | 16px 常规标题 |
| `{typography.headlineXsStrong}` | `{typography.headlineXsStrong.fontSize}` | `{typography.headlineXsStrong.fontWeight}` | 卡片 / 任务标题 |
| `{typography.headlineXxsStrong}` | `{typography.headlineXxsStrong.fontSize}` | `{typography.headlineXxsStrong.fontWeight}` | 小标题、chip |

**正文 — {typography.family.ui} Regular，行高 1.6（10/12px 为 1.3）**

| Token | 字号 | 用途 |
| --- | --- | --- |
| `{typography.bodyXl}` | `{typography.bodyXl.fontSize}` | 大号正文 |
| `{typography.bodyL}` | `{typography.bodyL.fontSize}` | 长段落 |
| `{typography.bodyM}` | `{typography.bodyM.fontSize}` | 卡片正文 |
| `{typography.bodyS}` | `{typography.bodyS.fontSize}` | 辅助、时间戳 |
| `{typography.bodyXs}` | `{typography.bodyXs.fontSize}` | Tab、微注释 |

**AI 语音 — {typography.family.aiVoice} Medium，行高 {typography.aiHeadlineXxs.lineHeight}**

| Token | 字号 | 用途 |
| --- | --- | --- |
| `{typography.aiHeadlineXsStrong}` | `{typography.aiHeadlineXsStrong.fontSize}` | AI 语音（大） |
| `{typography.aiHeadlineXxs}` | `{typography.aiHeadlineXxs.fontSize}` | 建议卡开场白 |

**选用**：内容区标题默认 `{typography.headlineCustom}`；Nav 居中名 `{typography.headlineMsStrong}`。对话 agent 回复用 `{typography.body*}`，不用等宽。

---

## 4. 布局原则

### 4.1 画布与安全区

| 元素 | Token | 尺寸 |
| --- | --- | --- |
| 画布宽 | `{layout.canvasWidth}` | `{layout.canvasWidth}` |
| 状态栏 | `{layout.statusBar}` | `{layout.statusBar}` |
| 导航栏 | `{layout.navBar}` | `{layout.navBar}` |
| 底部 Tab 区（含 Home 安全区） | `{layout.tabArea}` | `{layout.tabArea}` |

### 4.2 间距（{spacing.base}px 基准）

| 场景 | Token | 值 |
| --- | --- | --- |
| 文字与图标（同行） | `{spacing.iconTextInline}` | `{spacing.iconTextInline}` |
| 文字与图标（堆叠） | `{spacing.iconTextStacked}` | `{spacing.iconTextStacked}` |
| 组件内 | `{spacing.inComponent}` | `{spacing.inComponent}` |
| 卡片内行 / 卡片间距 | `{spacing.cardRow}` / `{spacing.cardGap}` | `{spacing.cardGap}` |
| 标准卡片内边距 | `{spacing.cardPadding}` | `{spacing.cardPadding}` |
| 大卡片内边距 | `{spacing.cardPaddingLarge}` | `{spacing.cardPaddingLarge}` |
| 页面水平边距 | `{spacing.pageInset}` | `{spacing.pageInset}` |
| 模块间距 | `{spacing.sectionGap}` | `{spacing.sectionGap}` |

### 4.3 圆角尺寸体系

| Token | 值 | 适用 |
| --- | --- | --- |
| `{radius.comp2}` | `{radius.comp2}` | tag、微标记 |
| `{radius.comp0}` | `{radius.comp0}` | buttonXs、Apply、描边 chip |
| `{radius.comp1}` | `{radius.comp1}` | buttonM/S、chat input |
| `{radius.card}` | `{radius.card}` | 内容卡片、建议卡、功能卡、Agent 列表、主输入入口 |
| `{radius.sheet}` | `{radius.sheet}` | Sheet、模态 |
| `{radius.pill}` | `{radius.pill}` | Tab Dock、Sheet Icon 导航 |

### 4.4 网格与容器

- **单栏优先**：默认竖向单栏；多列只用于局部区块（快捷入口、小卡片组）
- **固定顶/底**：顶部 Nav、底部 Tab / 输入条固定；中间可滚动
- **容器分组**：离散白卡 / 合并块面 / 流式列表

### 4.5 留白哲学

灰底 `{colors.backgroundDefault}` 本身就是留白；模块间距 `{spacing.sectionGap}`；首页建议卡 ≤4；浏览态疏、沉浸态密。

### 4.5.1 Agent Rail · AI 身份轨道

Crspy 在多个业务场景中使用「左侧 Agent 图标独立成轨，右侧内容缩进成列」的布局手法。它用于区分 AI / Agent 身份与业务内容：图标保留 Agent 的独特存在感，内容列保持稳定阅读线。

**结构**

- 左侧：Agent / Business 图标，通常 20px，独立占位，不参与正文排版
- 右侧：标题、描述、AI 主动话术、结构化内容、附件、操作按钮
- 右侧内容起点在同一卡片内保持一致
- 多张卡片连续出现时，右侧内容列形成统一阅读线
- 右上角更多操作（`...` / more）是条件槽位，不属于 Agent Rail 必备结构

**适用场景**

- 首页 AI 建议卡
- Agent 能力列表 / 智能体中心卡片
- AI 生成的结构化任务卡
- 航班 / 日程 / 会议 / 翻译等业务确认卡

**层级含义**

- 外层白卡：当前 AI 建议 / Agent 能力 / 业务确认场景
- 左侧 Agent 图标：身份与来源
- 右侧内容列：用户需要阅读、判断和操作的主体
- 内层灰卡：事件、文档、航班、日程等业务对象；可带轻微图形底纹表达事件语义，但底纹必须来自 Crspy / Hojo 图形化资产或已定义 pattern。无合适资产时使用纯 `{colors.containerSecondary}` 灰卡。

**底部 Action Footer**

- 卡片底部操作区不属于 Agent Rail 右侧内容列，应脱离缩进轨道
- Footer 在外层白卡内通栏布局，左右各留 `{spacing.pageInset}` 20px 或等效卡内边距
- 左侧放次操作 / 状态说明；右侧放主 CTA
- 主 CTA 使用 `{colors.containerBpDefault}` + `{colors.textInverse}`，圆角按 §6.6

**不要**

- 不要让图标和标题完全混成普通列表行
- 不要让标题、描述、附件、按钮各自重新对齐
- 不要把底部 Action Footer 缩进到 Agent Rail 右侧内容列
- 不要机械地每张卡都放右上角 more；只有存在忽略、稍后、固定、删除、更多设置等二级操作时才出现
- 不要把 Agent 图标放大成装饰插画
- 不要用 emoji 替代 Agent / Business 图标

### 4.6 图标库

禁止 emoji。Figma 源：[Hojo-Pa-Library](https://www.figma.com/design/YnzeGoynWLJLkKxnjBPFGE/Hojo-Pa-Library) — [System](https://www.figma.com/design/YnzeGoynWLJLkKxnjBPFGE/Hojo-Pa-Library?node-id=3373-1934) · [Business](https://www.figma.com/design/YnzeGoynWLJLkKxnjBPFGE/Hojo-Pa-Library?node-id=3369-1448) · [Illust](https://www.figma.com/design/YnzeGoynWLJLkKxnjBPFGE/Hojo-Pa-Library?node-id=3392-1985)

**两条链路**（组件名一致，资源来源不同）：

| 场景 | 用什么 |
| --- | --- |
| **Figma 设计稿** | 拖 Library 里的 `icon/*` 组件；看上文 Figma 文档页的命名与尺寸 |
| **生成代码**（HTML / React / 原生等） | daily **OSS 直链**（见下「生成代码时」）；**不打开 Figma** |
| **Figma → 代码**（接了 Figma 工具时） | 从稿里读组件名，仍按 OSS 规则拼 URL 写进代码 |

Figma 管**叫什么、多大**；OSS 管**代码里引哪张图**。无需 OSS 账号；需能访问 Figma 库（做稿）或 OSS 域名（写代码）。

#### 三类怎么分

| 类别 | Figma 组件名 | OSS | 尺寸 | 干什么 |
| --- | --- | --- | --- | --- |
| **System** | `icon/system-{name}` | `system/` | 16 / 20 / 24 / 32 | 导航、按钮、表单、媒体等通用 UI |
| **Business** | `icon/business-{name}` | `business/` | 16 / 20 / 24 / 32 | Agent、Tab、Focus、业务功能 |
| **Illust** | `icon/illust-{name}` | `illust/` | 40 / 60 / 80 / 100 | 空态、引导、特征说明（插画） |

System / Business **共用一套尺寸**；Illust 单独一套，**不要混用**。

#### System

- 单色线型为主；Fill 跟 `{colors.iconPrimary}` / `{colors.iconSecondary}` / `{colors.iconInverse}`
- 同功能常有 **filled / outline（line）** 两套：**默认优先 filled**；业务信息过载、需减弱图标权重时用 line。**不按选中态切换**两套
- 尺寸：**16** 密集内嵌 · **20** 列表/表单 · **24** 按钮/卡片/工具栏（默认） · **32** 导航栏/特征位
- 例：返回 `icon/system-nav-back` · 搜索 `icon/system-search` · chevron `icon/system-chevron-right`

#### Business

分四组（见 Figma Business 文档页）：

1. **导航 Tab** — `icon/business-tab-*`，**active / inactive 成对**，Tab 用 **24px**
2. **业务核心** — 会议、文档、知识、AI 等，列表/Agent 行 **20px**，卡片/工具栏 **24px**
3. **专注 Focus** — `icon/business-focus-*`，**仅 Focus 模式/日程类场景**，勿当通用 Agent 图标乱用
4. **品牌 Logo** — `icon/business-logo-*`，**禁止改色**

- 除 Logo 外，Figma 里可改 Fill；多色/Focus 类图标在 OSS 与组件库中**按原文件色**展示
- 图标与文字间距 **≥ `{spacing.iconTextInline}`（4px）**
- 用 Size 属性切尺寸，**不要手拉变形**

#### Illust

- 与 System 不同：更大、多色插画，**不改 Fill**
- **彩色版**：空态、引导、主内容说明
- **灰色版**（`-gray` 后缀或本身灰调）：禁用、次要、低权重
- **同一页面只选一种色调**，彩色/灰色不混用
- 尺寸：**40** 行内/气泡 · **60** 卡片内 · **80** 标准空态（默认） · **100** 全屏引导

#### 生成代码时（OSS）

生成 UI 代码时使用（HTML / React / 原生等均可），不限定语言。默认用 daily **OSS 直链**（下方 URL）；有 [pa-omni-ui](https://codeup.aliyun.com/673aa266ffd4b2733385b812/UI/pa-omni-ui) 仓库权限时，也可对照 `registry/*-entries.ts` 与组件用法：

```
https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-static/assets/pa/icon/{类别}/{文件名}.svg
```

文件名 = Figma 组件名去掉 `icon/` 前缀并加 `.svg`（如 `icon/system-nav-back` → `system/system-nav-back.svg`）。

```
# Web 示例 · System 导航 24 · Business 行 20 · Illust 空态 80
.../system/system-nav-back.svg
.../business/business-meeting.svg
.../illust/illust-document.svg
```

查全量文件名：[pa-omni-ui](https://codeup.aliyun.com/673aa266ffd4b2733385b812/UI/pa-omni-ui) → `registry/*-entries.ts`（system/business）· `iconLibrary/index.tsx` → `ILLUST_ITEMS`

**兜底**：OSS 找不到对应文件时，用 [Remix Icon](https://remixicon.com/) **fill** 风格替代（语义尽量接近）。**仅 System 类通用 UI** 可兜底；Business / Illust 无 PA 资源时勿用 Remix 冒充，改选已有 PA 图标或省略。禁止 emoji。

```
# Remix 兜底示例（Web）
https://cdn.jsdelivr.net/npm/remixicon@4.6.0/fonts/remixicon.css
<i class="ri-arrow-left-fill"></i>  → 优先 `ri-*-fill` 命名
```

#### 其他

- **头像**：圆形 · 80 / 44 / 24px
- **修饰图形**：Library「图形化」canvas 复用，最底层，勿自绘

---

## 5. 深度与层级

| 层级 | Token | 用途 |
| --- | --- | --- |
| L0 | `{elevation.l0.surface}` | 页面画布 |
| L1 | `{elevation.l1.surface}` + `{elevation.l1.border}` | 内容卡片 |
| L2 | `{elevation.l2.surface}` + `{elevation.l2.border}` + `{elevation.l2.overlay}` | 居中对话框、确认弹窗 |
| L3 | `{elevation.l3.surface}` + `{elevation.l3.border}` + `{elevation.l3.overlay}` | 模态底 Sheet（同声传译选语言、归档确认等） |
| L3-inline | `{elevation.l3.surface}` + `{elevation.l3.border}`（**无蒙层**） | 页面内常驻对话输入条 · §6.3 |
| Dark | `{elevation.dark.surface}` | 沉浸页、置顶暗色卡 |

**蒙层规则**：`{elevation.l2.overlay}` 与 `{elevation.l3.overlay}` 同色同值 —— `{colors.containerBpDefault}` @ **30%**，全屏铺满、阻断底层交互。不用纯黑 `rgba(0,0,0,.5)`，不用阴影替代。

**分割线规则**：分割线使用 1px `{colors.borderWeakDefault}`，只用于同一块面内部的信息分组。线条对齐内容列或内层卡片 padding，不贴满容器；在 `{colors.containerSecondary}` 灰卡内应弱化，必要时可省略。禁止纯黑 / 深灰 / 2px 以上重线。

**深度哲学**：灰底 vs 白卡色差为主；边框优先于阴影。

---

## 6. 组件样式规范

> Library 组件优先拖 instance；下列为 token 与结构约束。

### 6.1 底部标签栏（Tab Bar）

- 变体 `Selected`：首页 / 关注 / 知识库 / 我的
- 双段悬浮 Dock；`icon/business-tab-*` active/inactive
- 底部占位 `{layout.tabArea}`（已含 `{layout.homeIndicator}`）

### 6.2 顶部导航栏（Navigation Bar）

- 左 `icon/system-nav-back` · 中 `{typography.headlineMsStrong}` · 右图标或 `{colors.textBtDefault}` 文字操作
- 高 `{layout.navBar}` + 状态栏 `{layout.statusBar}` · 水平内边距 `{spacing.pageInset}`

### 6.3 输入入口（Input Entry）

Crspy 有两类输入入口：Home 的 **主输入入口** 用于启动一个真实任务；Chat 的 **完整对话输入框** 用于持续对话和上下文推进。二者视觉相近但角色不同，不能互相替代。

**Home 主输入入口（Ask / Task Entry）**：`{colors.containerPrimary}` · `{colors.borderBtWeakDefault}` · `{radius.card}` · placeholder `{typography.bodyM}` `{colors.textSecondary}` · 右侧 32px 语音 / 提交按钮（`{colors.containerBpDefault}` + `{colors.iconInverse}`）

- 它是首页的任务启动入口，不是检索组件
- 位于 Hero 下方，用一句 placeholder 引导用户输入真实任务
- 宽度占满内容区，左右保留 `{spacing.pageInset}`；高度约 50px
- 形态是轻量入口卡，不展示完整工具条、不承载多轮对话上下文
- 点击或提交后进入 Chat 对话执行态

**Chat 完整对话输入框（Conversation Input）**：`{colors.containerPrimary}` · `{radius.comp1}` · placeholder `{typography.bodyM}` `{colors.textSecondary}` · 工具条 + / 模型 / Instant / 语音 · **页面内常驻，无蒙层**（L3-inline）

- 对话 / Chat 页面必须使用完整对话输入框，不使用首页主输入入口的缩略态
- 结构：左侧工具入口（+ / 附件）+ 中央输入区 + 模型 / Instant / 语音等工具位
- 宽度占满内容区，左右保留 `{spacing.pageInset}`；固定在底部安全区上方
- Radius 使用 `{radius.comp1}`，不是 `{radius.card}`；不做首页入口卡样式

### 6.4 Agent 建议卡片（Suggestion Card）

`{colors.containerPrimary}` · `{radius.card}` · padding `{spacing.cardPadding}` · gap `{spacing.cardGap}`

1. `icon/business-*` Agent 图标 **20**（列表行；卡片内可用 **24**）+ Agent 名 `{typography.headlineXxsStrong}` `{colors.textBtDefault}` + 时间戳 `{typography.bodyS}` `{colors.textSecondary}`
2. **AI 话术**：`{typography.aiHeadlineXxs}` + `{colors.textBtDefault}`
3. 内容卡（可选）
4. Apply：`{colors.containerBpDefault}` + `{colors.textInverse}` · `{radius.comp0}`

### 6.5 按钮（HojoButton）

- CTA **不用** Pill 全圆角
- `buttonM` 52px · `buttonS` 44px · `buttonXs-fill/line` 34px
- 变体：default · `-line` · `-delete`（S）· `-disable` · `-loading`（S）
- buttonXs 默认宽 120px；文案超宽时左右各 `{spacing.pageInset}` 内边距

| | default | line | delete | disabled |
| --- | --- | --- | --- | --- |
| 背景 | `{colors.containerBpDefault}` | 白 | `{colors.textErrorDefault}` | `{colors.containerSecondary}` |
| 文字 | `{colors.textInverse}` | `{colors.textPrimary}` | `{colors.textInverse}` | `{colors.textPrimaryDisabled}` |

### 6.7–6.11 其他

- **状态标签**：错误 `{colors.containerSecondary}`+`{colors.textErrorDefault}`；一般 `{colors.containerBsDefault}`+`{colors.textPrimary}` · `{radius.comp2}`
- **任务 Card**：`{radius.card}` · 标题 `{typography.headlineXsStrong}`
- **消息列表项**：常规白底；置顶 `{colors.containerBpDefault}` · `{colors.textInverse}` / AI 字段 `{colors.textBtOnDark}`
- **对话气泡**：用户右 `{colors.containerSecondary}`+`{colors.borderDefault}`；AI 左 `{typography.bodyM}` **无品牌金**
- **氛围头部**：Default ~200–280px；Focus 深底；Conflict 错误色
- **设置列表**：`{colors.backgroundDefault}` 上分组 `{colors.containerPrimary}` · chevron `{colors.iconSecondary}`

---

## 7. 页面模式与模板

§6 规定组件怎么拼；§7 规定整页该用哪种骨架。做新页流程：**先选模式 → 组合 §6 组件**。

标准样板用于建立 Crspy 的高频页面骨架与风格锚点，不是全部页面模板库。未命中样板的新页面，应先选择最接近的页面模式，再按 §2-§6 的基础规则组合组件，并遵循 §8 的全局约束。样板提供层级、节奏、对齐和视觉语气参考，不替代 UX 对业务信息结构的判断。

| 类型 | 特征 | 铺底 |
| --- | --- | --- |
| Tab 主框架 | 有 §6.1 Tab Bar · 内容可纵向滚动 | `{colors.backgroundDefault}` |
| 功能子页 | §6.2 顶栏返回 · 通常无 Tab | `{colors.backgroundDefault}` |
| 沉浸 / 混合 | 深底播放区，或整页 `{colors.containerBpDefault}` | 按区域分档 |

| 页面模式 | 对应入口 | 骨架要点 | 复用 §6 |
| --- | --- | --- | --- |
| 首页 | 首页 Tab | Hero + 主输入入口 + 快捷入口 + 建议流 | 6.1·6.3·6.4 |
| 关注 | 关注 Tab | 置顶暗色卡 + 通知流 | 6.2·6.9 |
| 日程 Agent | Agent 入口 | 氛围头 + Task + Agenda | 6.8·6.7 |
| 我的 | 我的 Tab | 头像 Hero + Pro 卡 + 设置列表 | 6.2 |
| Agent 目录 | push | Agent 列表 | 6.5 |
| Agent 主页 | push | 标识 + 双操作 + 列表/空态 | 6.2·6.5 |
| 转写详情 | push | 上深播放 + 下 Sheet Tab | 6.2·6.6 |
| 场景对话 | Chat | 气泡 + 结构化场景卡 + 输入 | 6.3·6.4·6.6 |

未覆盖（知识库、Chat 列表等）：选最接近模式 + §6 组合。

### 7.1 标准样式样板 · Home 首页入口态

定义首页入口态的默认视觉节奏。生成时迁移布局密度、层级、品牌金位置与模块节奏，不复刻示例的业务内容 / Agent 名 / 文案。

**适用场景**

- App 首页 / AI 助手入口
- 默认首页入口态
- 展示「主输入入口 + 高频能力 + AI 主动建议」的首屏

**槽位结构**

1. **顶部系统区**
   - Status Bar 47px，Nav 区约 44px
   - 左侧菜单 / 中央品牌标识 / 右侧通知或工具入口
   - 顶部保持稀疏，不放标题型大导航

2. **Hero 产品定位文案**
   - 使用 `{typography.headlineMStrong}`，字号 28px，行高 1.3
   - 位置从左侧 `{spacing.pageInset}` 开始
   - 文案最多 2 行，优先表达「欢迎进入 Crspy + 开始一个真实任务」
   - 推荐语气：直接、克制、行动导向，不写营销口号
   - 示例：`Welcome to Crspy.` / `Try one real task first`
   - Hero 是首页最大文字锚点，不要再增加大插画或长副标题

3. **主输入入口（Ask / Task Entry）**
   - 宽度占满内容区，不贴画布边缘：`{layout.canvasWidth} - {spacing.pageInset} * 2`，即 402 - 20×2 = 362px
   - 左右各保留 `{spacing.pageInset}` 20px 页面边距
   - 使用 `{colors.containerPrimary}` + `{colors.borderBtWeakDefault}` + `{radius.card}`
   - 高度约 50px
   - placeholder 使用 `{typography.bodyM}` + `{colors.textSecondary}` 或 disabled 透明度
   - 右侧可放语音按钮；按钮用深色 `{colors.containerBpDefault}` + 反色图标

4. **快捷功能区**
   - 位于主输入入口下方，作为首屏能力入口
   - 与主输入入口 / 建议流不同：快捷功能区可做横向通栏，不强制保留 `{spacing.pageInset}` 20px 页面边距
   - 通栏拼贴允许贴近或轻微裁切到画布左右边缘，用来形成首页第一屏的能力展示张力
   - 推荐 2-4 个功能卡，不超过 4 个
   - 可使用非均分拼贴：1 张大卡 + 2 张小卡，形成首页识别度
   - 卡片圆角统一 `{radius.card}`，可有弱边框
   - 功能卡可使用轻微材质 / 图形纹理，但不得变成彩色营销卡片

5. **建议流标题**
   - 使用 `{typography.headlineCustom}`
   - 与上方功能区保持清晰段落间距
   - 标题应短，例如 `Suggestion for you.`

6. **AI 建议卡流**
   - 单列卡片，宽度占满内容区
   - 卡片使用 `{colors.containerPrimary}` + `{colors.borderWeakDefault}` + `{radius.card}`
   - 卡片间距约 12-20px，页面节奏保持松弛
   - 建议流默认准备 2-4 张卡片；首屏附近通常只露出 1-2 张，其余通过纵向滚动浏览
   - 每张卡必备：Agent 图标 20px、AI 主动话术、内层事件灰卡；附件 chip、操作按钮、more 按用户 query 与 UX 信息结构决定
   - 对齐方式：Agent 图标独立占左侧 20px 轨道；AI 主动话术、卡片标题、内容摘要、附件、操作按钮统一缩进到右侧内容列
   - 右侧内容列起点在整张卡内保持一致，形成稳定阅读线；不要让标题、附件、按钮各自重新对齐
   - 操作层级先看任务：能直接执行的建议给主 CTA；需要继续询问的建议给提问入口；仅用于管理建议本身时才给 more
   - more（`...`）用法遵循 §4.5.1：仅存在二级管理操作时出现，不逐卡机械放置，服务信息结构而非复刻样张
   - AI 主动话术：`{typography.aiHeadlineXxs}` + `{colors.textBtDefault}`
   - 内层事件灰卡：`{colors.containerSecondary}` + `{radius.comp0}`，承载卡片标题、内容摘要、附件、操作按钮
   - 卡片标题：`{typography.headlineMsStrong}`；内容摘要：`{typography.bodyM}`
   - 附件 chip：`{colors.containerSecondary}` + 文件图标 + `{typography.bodyS}`
   - 操作按钮：`{colors.containerBpDefault}` + `{colors.textInverse}` + `{radius.comp0}`

**可迁移规则**

- 首页首屏先建立「AI 助手入口」，再展示能力卡，最后进入建议流。
- 品牌金只用于 AI 主动话术、Agent 身份、关键时间 / 状态；不要用于普通正文。
- 建议卡的 AI 话术可以使用 JetBrains Mono，但卡片正文和标题使用 Montserrat。
- 建议卡遵循 §4.5.1 Agent Rail：外层白卡表达 AI 建议、内层灰卡表达业务对象；结构、缩进与底纹规则见 §4.5.1。
- 功能卡可以有轻微图形纹理，但主层级仍靠白卡、弱边框、浅灰画布建立。
- 首页允许更强的视觉节奏，但仍必须保持克制：卡片少、留白足、颜色少。

**不要复刻**

- 不要固定示例文案、业务内容、Agent 名称、文件名。
- 不要把所有功能卡都做成同一张图形纹理。
- 不要复用旧 token 名，如 `radiuschat`；统一使用 `{radius.card}`。
- 不要使用纯黑 `#000000` 作为正文；统一使用 `{colors.textPrimary}`。
- 不要使用 SF Pro 作为产品 UI 字体；状态栏可视作系统区域，不作为 Crspy 字体规则来源。
- 不要裸写灰色值，如 `#868686` / `#f2f2f2` / `#ebebeb`；应回到 `{colors.textSecondary}`、`{colors.containerSecondary}`、`{colors.backgroundDefault}`。
- 不要把装饰渐变扩展为通用规范；只有功能卡内部图形材质可少量使用，且优先引用资产。

**首页生成检查**

- 画布宽度是否为 `{layout.canvasWidth}` 402px？
- 页面铺底是否为 `{colors.backgroundDefault}`？
- Hero 是否为最大文字锚点，且不超过 2 行？
- 主输入入口是否为白卡 + 品牌弱边框 + `{radius.card}`，左右各留 20px？
- 首屏快捷功能是否 2-4 个，不堆满？
- 建议卡是否为单列白卡，圆角 `{radius.card}`，无投影？
- 品牌金是否只出现在 AI 相关位置，且首屏不超过 3 处？
- 是否没有 emoji、蓝色科技感、大面积金色、强投影？

### 7.2 标准样式样板 · Chat 对话执行态

定义对话页在「提问、澄清、执行、返回结果」中的默认骨架。Chat 不复用 Home Hero 与主输入入口；核心是持续对话、上下文推进与任务执行。

它不是三套页面，而是 **一个骨架 + 三种响应模式**。先定 query 与信息结构，再选响应模式。

**适用场景**

- 用户从首页主输入入口进入对话
- 用户在 Chat 中继续追问、补充上下文、上传内容
- AI 根据上下文生成文本回答、结构化卡片、任务进度或确认操作
- 日程、航班、会议室、报销、日报、知识问答等对话驱动任务

**共同骨架**

1. **顶部导航**
   - 使用 §6.2 顶栏返回
   - 标题默认可为 `Chat`，也可替换为当前任务 / Agent 名称
   - 下拉、更多、分享等工具入口按任务需要出现，不作为必备槽位

2. **对话内容区**
   - 页面铺底使用 `{colors.backgroundDefault}`
   - 顶部 Nav 与底部输入框固定，中间内容区纵向滚动
   - 用户消息右侧对齐，使用 §6.7 用户气泡：`{colors.containerSecondary}` + `{colors.borderDefault}`
   - AI 内容左侧自然流动，不强制包成气泡；AI 正文使用 `{typography.bodyM}` / `{typography.bodyL}` + `{colors.textPrimary}`，不使用品牌金
   - 检索、处理中、创建中等过程状态使用低强调文本：`{typography.bodyS}` + `{colors.textSecondary}`，可配 16-20px system/business 图标

3. **底部完整 Chat Input**
   - 必须使用 §6.3 完整对话输入框，不使用 Home 主输入入口的缩略态
   - 固定在底部安全区上方，左右保留 `{spacing.pageInset}`
   - 结构包含左侧工具入口、中间输入区、右侧模型 / Instant / 语音 / 发送等操作
   - 输入框是对话页的 L3-inline 常驻组件，不加蒙层，不做悬浮投影

**响应模式**

1. **Text Answer · 文本回答态**
   - 用于知识问答、解释、总结、带图片 / 媒体的普通回答
   - AI 回复可以直接以文本流出现，不需要外层白卡
   - 图片、文件、引用内容可使用 `{colors.containerPrimary}` 白卡或 `{colors.containerSecondary}` 灰卡承载
   - 不要把所有 AI 回复都做成建议卡；只有出现可执行任务或结构化对象时才升级为卡片

2. **Structured GUI · 结构化执行态**
   - 用于 AI 已识别出可执行任务，并能生成可确认的结构化对象
   - 典型对象：航班日程、会议室预订、报销单、日报草稿、待办列表
   - 使用外层白卡表达 AI 建议 / 当前任务，使用内层灰卡表达业务对象
   - 结构化卡片遵循 §4.5.1 Agent Rail：左侧 Agent 图标独立成轨，右侧内容列承载 AI 主动话术与业务对象
   - 底部操作区按 §4.5.1 Bottom Action Footer：不缩进到 Agent Rail 右侧内容列，通栏左右留 `{spacing.pageInset}` 或等效卡内边距
   - 主 CTA 使用 `{colors.containerBpDefault}` + `{colors.textInverse}`；次操作使用文字按钮或弱按钮

3. **Workflow · 澄清 / 进度 / 结果态**
   - 用于 AI 需要继续追问、等待用户选择、展示处理中、展示完成结果或请求最终确认
   - 澄清问题使用 AI 正文，不必放入白卡；选项可用 chip / 小卡 / 列表，按信息量选择
   - 进度状态使用低强调行或轻量状态卡，不要做成强视觉弹窗
   - 完成结果可使用结果卡；需要确认的结果使用 Structured GUI 的外层白卡 + Action Footer
   - 选项图标必须来自 §4.6 icon/system-* 或 icon/business-*；不要用 emoji 表达选项语义

**卡片与操作规则**

- Chat 中的卡片由信息结构决定，不由样张槽位决定
- 只有「AI 建议 / 可执行对象 / 结果汇总 / 需要确认」才使用外层白卡
- more（`...`）遵循 §4.5.1；普通回答、单一确认任务、短结果卡可省略
- 分割线遵循 §5
- 内层灰卡可表达业务语义；图形底纹按 §4.5.1

**可迁移规则**

- Chat 先表达上下文，再表达 AI 正在做什么，最后给用户下一步操作
- 文本回答保持流式，任务对象才卡片化
- AI 主动语气可以克制地使用品牌金，但长正文、用户气泡、普通说明不使用品牌金
- 对话页底部输入框是完整操作中心，不能退化成首页 ask bar
- 结构化业务卡与首页建议卡共用 Agent Rail，但 Chat 里可以更紧凑、更任务导向

**不要复刻**

- 不要复刻测试画板里的 emoji、随机图形、临时文案或具体业务内容
- 不要把澄清、进度、结果确认等任务流误判为普通长文本回答
- 不要把每条 AI 消息都装进白卡或气泡
- 不要机械地每张卡都放右上角 more
- 不要用 Home Hero、Home 快捷功能区或 Home 主输入入口替代 Chat 结构

**Chat 生成检查**

- 是否使用 `{colors.backgroundDefault}` 作为页面铺底？
- 是否有顶部 Chat / 任务导航、底部完整 Chat Input、中间可滚动内容区？
- 用户消息是否右对齐，AI 内容是否左侧自然流动？
- 是否根据 query 选择 Text Answer / Structured GUI / Workflow，而不是复刻某张样图？
- 结构化卡片是否遵循 Agent Rail，底部 Action Footer 是否通栏对齐？
- more 是否只在存在二级管理操作时出现？
- 分割线是否为 1px `{colors.borderWeakDefault}`，且没有贴满容器或使用深色重线？
- 是否没有 emoji、蓝色科技感、强投影、随机渐变？

### 7.3 标准样式样板 · Agent 首页 / 能力首页态

定义进入某个智能体后的首页结构。它不是 Home，也不是 Chat；目标是让用户快速理解当前 Agent 能做什么、如何开始、最近产出了什么。

先定 Agent 的工作类型，再选主任务入口形式；不要套同一个固定模板。

**适用场景**

- 单个智能体 / 能力页首页
- 录音、翻译、知识库、日程、文档处理等垂直 Agent
- 用户需要从 Agent 首页启动任务、查看最近产物或管理 Agent 资产

**共同骨架**

1. **顶部 Agent 身份区**
   - 使用 §6.2 顶栏返回
   - 左侧返回，右侧可放更多、上传、设置等工具入口
   - Agent 图标 + Agent 名称是首屏身份锚点，通常位于顶部内容区左侧
   - 可使用轻微图形背景表达 Agent 氛围，但背景不得压过操作入口和内容阅读
   - Agent 首页不需要 Home Hero；不要使用大段欢迎文案替代 Agent 身份

2. **主任务入口区**
   - 位于 Agent 身份区下方，是当前 Agent 最重要的启动入口
   - 入口形式由 Agent 工作类型决定，可为大按钮组、输入面板、上传区、状态面板或仪表盘
   - 主入口应在首屏可见，不被最近列表挤压到首屏之外
   - 主入口使用 `{colors.containerPrimary}` 白卡、弱边框和 `{radius.card}`；需要承载输入时可使用更大的面板高度

3. **次级能力区**
   - 用于展示当前 Agent 的 1-3 个辅助能力或常用模式
   - 通常使用 2 列小卡或横向卡片，不强制使用 Agent Rail
   - 能力卡表达「可以做什么」，不是 AI 主动建议，不要套用首页建议卡结构
   - 能力卡图标使用 §4.6 Business / System 图标，文字保持短句

4. **最近活动 / 最近产物**
   - 承载最近记录、历史任务、处理结果、知识资产、生成内容或待处理状态
   - 列表区标题应短，例如 `最近活动` / `历史记录` / `最近产物`
   - 右侧可有 `查看全部`，仅在存在完整列表页时出现
   - 列表项使用白卡或流式列表，根据内容复杂度选择；不要为了统一而全部卡片化

**主任务入口变体**

1. **Action Launcher · 操作启动型**
   - 适合录音、上传、扫描、生成等明确动作
   - 首屏放 2 个左右主按钮或大入口卡
   - 主按钮可并列，也可主次分层
   - 按钮区下方可放低强调提示条，用于说明当前任务状态或推荐操作

2. **Input Surface · 输入工作台型**
   - 适合翻译、改写、总结、问答等以输入内容开始的 Agent
   - 首屏放大输入面板，placeholder 说明当前可输入的内容
   - 输入面板内可包含模式选择、语言选择、附件、语音等工具
   - 输入型 Agent 可以没有底部 Chat Input；主输入面板本身就是当前 Agent 的工作入口

3. **Asset Dashboard · 资产仪表盘型**
   - 适合知识库、文档库、项目库等资产型 Agent
   - 首屏优先展示资产入口、待处理状态、关键指标或最近活跃
   - 指标只展示对用户判断有帮助的信息，例如数量、状态、完成率、更新时间
   - 指标卡可使用 `{typography.headlineCustom}` / `{typography.headlineMsStrong}` 强化数字，但颜色保持克制

**列表与卡片规则**

- 最近活动列表根据内容复杂度选择卡片密度：短历史可用简洁列表，复杂产物用白卡
- 标题使用 `{typography.headlineXsStrong}` 或 `{typography.headlineMsStrong}`，摘要使用 `{typography.bodyS}` / `{typography.bodyM}`
- 时间、状态、时长、数量等元信息使用 `{typography.bodyS}` + `{colors.textSecondary}`
- 标签 / 状态 chip 使用 `{colors.containerBsDefault}`，品牌金只用于 Agent 身份或关键 AI 状态
- 分割线遵循 §5

**可迁移规则**

- Agent 首页先建立「这是哪个 Agent」，再给出「从哪里开始」，最后展示「最近发生了什么」
- 主任务入口优先级高于最近列表；最近列表用于承接回访与继续任务
- Agent 首页可以比 Home 更垂直、更业务化，但仍保持浅灰铺底、白卡分组、弱边框和克制色彩
- Agent 首页不默认出现底部 Tab，也不默认出现 Chat Input；是否出现取决于它处于主 Tab、push 页面还是对话容器内
- 能力卡、历史记录、指标卡不是 AI 建议卡，只有 AI 主动生成的建议 / 确认对象才使用 Agent Rail

**不要复刻**

- 不要把具体 Agent 名称、会议标题、文件名、历史记录内容写成模板固定内容
- 不要把 Agent 首页做成 Home 首页的大 Hero 欢迎页
- 不要把 Agent 首页强行做成 Chat 对话页；底部完整 Chat Input 不是必备结构
- 不要把能力卡、历史记录、指标卡都套用 Agent Rail
- 不要把外部 App 的媒体流、封面图比例、喜欢按钮等业务结构迁移为 Crspy 通用规范

**Agent 首页生成检查**

- 是否能在首屏明确看出当前 Agent 身份？
- 是否根据 Agent 工作类型选择了 Action Launcher / Input Surface / Asset Dashboard？
- 主任务入口是否在首屏可见且优先级高于最近列表？
- 能力卡是否只表达能力入口，没有误用 AI 建议卡结构？
- 最近活动 / 最近产物是否根据复杂度选择了合适的列表或卡片密度？
- 是否没有把 Home Hero、Chat Input 或 Agent Rail 机械套进所有 Agent 首页？

### 7.4 标准样式样板 · 用户中心 / 系统设置

定义用户资产入口与系统设置页。用户中心聚合账号、订阅、存储、设备与系统入口；设置详情页处理资料、偏好、通知、权限等低频管理。

二者是系统壳层页，不是 Home / Chat / Agent 首页。视觉更克制，重在清晰分组、稳定列表、可扫描密度。

#### User Center · 我的页

**适用场景**

- 我的 / 个人中心 Tab
- 账号资产、订阅、存储、设备、设置入口聚合
- 用户进入系统管理与个人资料的主入口

**槽位结构**

1. **顶部身份区**
   - 使用浅灰铺底 `{colors.backgroundDefault}`
   - 头像居中或偏上居中，用户名作为主标题
   - 编辑资料入口使用低强调文本 + chevron，不做主 CTA
   - 可使用轻微图形背景表达品牌氛围，但不压过头像和用户名

2. **账户状态卡**
   - 使用 `{colors.containerPrimary}` + `{colors.borderWeakDefault}` + `{radius.card}`
   - 承载 Pro / 订阅状态 / 存储用量 / 空间入口等账户资产信息
   - 主要数字可使用 `{typography.headlineCustom}` 或 `{typography.headlineMsStrong}`
   - 进度条使用深色 `{colors.containerBpDefault}` 或弱色，不使用彩色渐变
   - 主操作按钮使用 `{colors.containerBpDefault}` + `{colors.textInverse}`，圆角按 §6.6

3. **重点入口卡**
   - 用于设备、同步、空间、会员等高价值入口
   - 单行白卡，左侧图标 + 标题，右侧状态 / 设备名 / chevron
   - 若只有普通设置项，不必单独做重点入口卡

4. **分组设置列表**
   - 设置项按语义分组，例如账号与偏好、数据与权限、退出登录
   - 每组使用白卡容器，组内行项使用弱分割线
   - 行项结构：左侧图标，标题，右侧当前值或 chevron
   - 图标使用 §4.6 system/business，低权重，不作为视觉主角

5. **底部状态信息**
   - 可展示版本号、build、状态等系统信息
   - 使用 `{typography.bodyXs}` + `{colors.textSecondary}`，低强调

**不要**

- 不要把用户中心做成 Home Hero 欢迎页
- 不要在用户中心放 Chat Input 或 AI 建议流
- 不要把每个设置入口都做成独立大卡，普通入口应保持列表密度
- 不要让账户状态卡、设备卡、设置列表使用同一视觉权重

#### Settings Detail · 设置详情页

**适用场景**

- 编辑资料
- 个性化 / 默认模型 / AI 偏好
- 消息通知 / 权限 / 隐私 / 语言等系统设置

**共同骨架**

1. **顶部导航**
   - 使用 §6.2 顶栏返回
   - 标题居中，简短明确，例如 `编辑资料` / `个性化` / `消息通知`
   - 右侧操作仅在需要保存、完成、更多设置时出现

2. **设置内容区**
   - 页面铺底使用 `{colors.backgroundDefault}`
   - 内容从顶部导航下方开始，左右使用 `{spacing.pageInset}` 或等效边距
   - 设置项默认纵向排列，保持足够行高和留白
   - 不需要大面积卡片包裹；只有二级选项组、关联选项或复杂内容需要灰色容器

**行项类型**

1. **资料编辑行**
   - 左侧：标题 + 说明文字
   - 右侧：当前值 + chevron
   - 适合姓名、性别、生日、语言、默认模型等可进入下一页选择的项目

2. **开关设置行**
   - 左侧：标题 + 说明文字
   - 右侧：switch
   - 适合通知、个性化推荐、参考记忆、权限开关等二元设置
   - switch 使用深色开启态与浅色关闭态，不使用品牌金作为默认开关色

3. **分组子选项**
   - 使用 `{colors.containerSecondary}` 或弱底容器承载多个从属选项
   - 用于通知类型、权限范围、已选渠道等二级内容
   - 选中态使用 system check 图标或深色圆点，不使用 emoji
   - 子选项之间使用 §5 弱分割线，线条对齐容器内 padding

**列表与分割线规则**

- 分割线遵循 §5（此处限组内行项分隔）
- 行内标题使用 `{typography.bodyM}` 或 `{typography.headlineXxsStrong}`，说明使用 `{typography.bodyS}` + `{colors.textSecondary}`
- 右侧当前值使用 `{colors.textSecondary}`，chevron 使用 `{colors.iconSecondary}`
- 危险操作如退出登录、删除账号应单独分组，避免混入普通设置组

**可迁移规则**

- 用户中心强调账号资产与系统入口；设置详情强调编辑效率与信息清晰
- 管理类页面优先保证可扫描性，不追求强视觉冲击
- 白卡用于分组，弱分割线用于组内行项；不要用阴影制造层级
- 设置页中的图形背景只能出现在身份区或头像区，不进入普通表单列表

**用户中心 / 设置生成检查**

- 页面是否明确区分用户中心首页与设置详情页？
- 用户中心是否包含身份区、账户状态、重点入口、分组设置列表？
- 设置详情页是否使用顶栏返回 + 列表 / 表单结构，而不是 Home 或 Chat 结构？
- 行项是否根据内容选择了资料编辑、开关设置或分组子选项？
- 分割线是否使用 §5 弱分割线规则？
- 是否没有把普通设置入口做成过多大卡或 AI 建议卡？

---

## 8. 规范与禁忌

> 规则按强度分三档,AI 生成时据此判断可否变通:
> - **MUST** — 硬约束,破坏即不符合 Crspy,任何情况不得违反
> - **SHOULD** — 强建议,除非有明确语境理由,否则遵循
> - **NEVER** — 绝对禁止的反模式;**AVOID** — 应避免但有明确例外

### MUST

- 页面铺底 `{colors.backgroundDefault}`；块面 `{colors.containerPrimary}` + `{colors.borderWeakDefault}`
- 文字用 `{colors.text*}`，图标着色见 §4.6
- 品牌金按背景选 `{colors.textBtDefault}` / `{colors.textBtOnDark}`
- 中英文正文统一 `{typography.family.ui}`；AI 主动话术用 `{typography.family.aiVoice}` + 品牌金
- UI 图标用 `icon/system-*` / `icon/business-*`（§4.6）
- 底部预留 `{layout.tabArea}` 占位
- 模态底 Sheet、居中对话框铺 `{elevation.l2.overlay}` / `{elevation.l3.overlay}`（`{colors.containerBpDefault}` @ 30%）

### SHOULD

- CTA 用 HojoButton（`{radius.comp0}` / `{radius.comp1}`）；Pill 仅 Tab Dock / Sheet Icon 导航
- 沉浸页整页 `{colors.containerBpDefault}`；空状态见 §4.6
- 首页建议卡 ≤4，宁留白不堆满
- 单屏强调色 ≤2 —— 仅 `{colors.textErrorDefault}` + 品牌金

### NEVER

- 冷蓝 / 冷灰
- 用 `{colors.containerPrimary}` 当整页铺底
- CTA 用 Pill 全圆角
- 尖角小于 `{radius.comp2}`
- 用阴影替代弱边框
- AI 自绘随机矩形、渐变块、玻璃拟态、3D 体块作为图形底纹（无合适资产时宁可不用底纹）
- 对话 agent 回复正文用等宽 / 品牌金；AI 对话气泡正文用品牌金
- 深浅品牌金 token 混用
- `{colors.containerBtWeakDefault}` 作默认表面或大面积铺底；中性 chip/tag 用它（应用 `{colors.containerBsDefault}`）
- emoji 替代图标（含附件 / 文件指示器）
- 模态 Sheet / 对话框无蒙层，或蒙层用纯黑 / 冷灰而非 `{colors.containerBpDefault}` @ 30%

### AVOID

- 白卡内嵌套弱底（`{colors.containerSecondary}` / `{colors.containerBsDefault}`）加 `{colors.borderWeakDefault}` 描边 —— 靠色差区分层级；内部分割线除外

---

## 9. Agent Prompt Guide

本节给 AI / Agent 生成 Crspy 设计稿时使用。它不是新的视觉规范；所有数值与规则仍以 §0-§8 为准。本节提供快速参考、提示片段和迭代方法，帮助生成时保持 Crspy 风格，同时避免直接复刻某个样板。

### 9.1 快速参考

- 画布：`{colors.backgroundDefault}`
- 块面：`{colors.containerPrimary}` + `{colors.borderWeakDefault}`
- 弱底：`{colors.containerSecondary}` / `{colors.containerBsDefault}`
- 深色操作：`{colors.containerBpDefault}` + `{colors.textInverse}`
- 文字：`{colors.textPrimary}` / `{colors.textSecondary}`
- 品牌金：`{colors.textBtDefault}` / `{colors.textBtOnDark}`，仅用于 AI 主动话术、Agent 身份、关键时间 / 状态
- 圆角：卡片 / 主输入入口用 `{radius.card}`；按钮用 `{radius.comp0}` / `{radius.comp1}`；Chat 输入框用 `{radius.comp1}`
- 图标：按 §4.6 使用 `icon/system-*` / `icon/business-*` / `icon/illust-*`，不用 emoji
- 分割线：1px `{colors.borderWeakDefault}`，只在同一块面内部做信息分组

### 9.2 Prompt 片段

| 用户需求特征 | 优先选择 |
| --- | --- |
| 打开 App，开始一个真实任务，看到建议流 | §7.1 Home 首页入口态 |
| 用户已经在对话中，需要 AI 回答、追问、执行或确认 | §7.2 Chat 对话执行态 |
| 进入某个垂直智能体，启动该 Agent 的任务或查看最近产物 | §7.3 Agent 首页 / 能力首页态 |
| 账号、订阅、存储、设备、资料、通知、权限等管理类页面 | §7.4 用户中心 / 系统设置 |
| 结构化 AI 建议 / 确认对象 | §4.5.1 Agent Rail + §6.4 |
| 普通设置、历史、记录、资源列表 | §6.7–6.11 / §7.4 的列表与分组规则 |
| 不命中以上模式 | 选择最接近模式，按 §2-§6 组合，不新增随机风格 |

**通用生成片段**

> 先理解业务目标和用户动作，再选择最接近的 §7 页面模式。未命中标准样板时，按 §2-§6 组合组件，不要为了套模板改变业务信息结构。

**结构化 AI 卡片片段**

> 如果是 AI 主动建议或确认对象，使用 §4.5.1 Agent Rail：左侧 Agent 图标独立成轨，右侧内容列承载 AI 话术和业务对象。外层白卡表达 AI 建议，内层灰卡表达业务对象；底部 Action Footer 通栏对齐，不缩进进内容列。

**Chat 页面片段**

> Chat 页面使用顶部导航、可滚动内容区和底部完整 Chat Input。AI 正文不强制白卡化；只有可执行对象、确认结果或复杂产物才使用结构化卡片。

**设置 / 列表片段**

> 管理类页面使用白卡分组、弱分割线和稳定列表密度。普通设置项、历史记录、能力入口卡不使用 Agent Rail。

### 9.3 关键判断与模式选择

**是否使用 Agent Rail**

- 使用：AI 主动建议、AI 生成的结构化确认卡、需要区分 Agent 身份与业务对象的卡片
- 不使用：普通设置项、历史记录、能力入口卡、指标卡、用户资料表单

**是否使用完整 Chat Input**

- 使用：Chat 对话执行态，需要持续追问、补充上下文或多轮输入
- 不使用：Home 首页、Agent 首页、用户中心、普通设置页

**是否使用外层白卡**

- 使用：需要承载一个独立判断单元，如建议、确认对象、账户状态、复杂产物
- 不使用：普通文本回答、简单设置行、低复杂度历史列表

**是否使用 more（`...`）**

- 使用：存在忽略、稍后、固定、删除、更多设置等二级管理操作
- 不使用：单一确认任务、普通回答、普通列表项、没有二级操作的卡片

### 9.4 迭代指南

1. 先判断业务信息结构，再选择页面模式
2. 一次只生成或修正一个主要区块，避免同时改变布局、颜色、文案和组件
3. 引用 token 名称，不裸写颜色、圆角、字号、阴影
4. 样板只提供层级、节奏、对齐和视觉语气，不复刻业务文案、文件名、Agent 名称或测试内容
5. 图形底纹必须来自 Crspy / Hojo 图形化资产或已定义 pattern；无合适资产时使用纯 `{colors.containerSecondary}`
6. 生成后先检查页面模式是否选对，再检查 Agent Rail、Chat Input、more、分割线是否误用
7. 最后对照 §8 全局 Do / Don't；发现冲突时，以基础 token、组件规则和业务信息结构优先

**输出要求**

- 不复刻样板里的业务文案、文件名、Agent 名称或测试内容
- 不把标准样板当作全部页面模板库
- 不因视觉统一而牺牲 UX 信息结构
- 不自绘随机图形底纹；无合适图形资产时使用纯 `{colors.containerSecondary}`
- 不新增未定义色彩、圆角、阴影、字体或装饰风格

---

## 10. 输出前自检清单（Pre-output Checklist）

> 生成 / 交付任何 Crspy 稿件前，从上到下逐项自检。任一项不通过，回到对应章节修正后再输出。清单按三阶段递进：**基础值对不对 → 组件结构齐不齐 → 视觉气质有没有味儿**。

### 基础 · 值层（对应阶段①）

- [ ] 页面铺底是否为 `{colors.backgroundDefault}`，白块面是否为 `{colors.containerPrimary}`（没有把白卡当整页铺底）？
- [ ] 是否有裸写野灰值（如 `#868686` / `#f2f2f2` / `#ebebeb` / 纯黑 `#000000`），而没有回到 token？
- [ ] 所有颜色是否都能对回 §0 token，没有冷蓝 / 冷灰？
- [ ] 字体是否只用 Montserrat（UI）+ JetBrains Mono（仅 AI 主动语音），字号字重是否命中 §3 字阶？
- [ ] 圆角是否命中 §0：卡片 `{radius.card}`、按钮 `{radius.comp0}`/`{radius.comp1}`、Chat 输入 `{radius.comp1}`、Sheet `{radius.sheet}`，CTA 没有用 Pill 全圆角？
- [ ] 间距是否走 `{spacing.*}`，页面左右是否为 `{spacing.pageInset}` 20px？

### 组件 · 结构层（对应阶段②）

- [ ] 是否先选对 §7 页面模式（Home / Chat / Agent 首页 / 用户中心），而不是套错骨架？
- [ ] 结构化 AI 建议 / 确认卡是否遵循 §4.5.1 Agent Rail，底部 Action Footer 是否通栏、未缩进进内容列？
- [ ] Agent Rail、完整 Chat Input、外层白卡、more（`...`）是否只在该出现时出现（对照 §9.3 关键判断）？
- [ ] 层级是否只靠「灰底 vs 白卡 + 1px `{colors.borderWeakDefault}`」，没有用阴影替代边框？
- [ ] 分割线是否为 1px `{colors.borderWeakDefault}`、只在块面内部分组、不贴满容器、无深色重线？
- [ ] 模态底 Sheet / 居中对话框是否铺了 `{colors.containerBpDefault}` @ 30% 蒙层（非纯黑 / 冷灰）？

### 气质 · 味道层（对应阶段③）

- [ ] 品牌金一屏是否 ≤3 处，且只在 AI 说话 / 做事 / 呈现状态时点亮（深浅金未混用）？
- [ ] 首页建议卡是否 ≤4，留白是否充足（宁留白不堆满）？
- [ ] 单屏强调色是否 ≤2（仅 `{colors.textErrorDefault}` + 品牌金），没有多彩营销风？
- [ ] AI 对话气泡正文是否用 `{colors.textPrimary}` / `{colors.textInverse}`，没有等宽 / 没有品牌金？
- [ ] 图标是否全部来自 `icon/system-*` / `icon/business-*` / `icon/illust-*`，**没有任何 emoji**（含附件 / 文件指示器）？
- [ ] 图形底纹是否只引用 Crspy / Hojo 图形化资产，没有自绘随机矩形 / 渐变 / 玻璃拟态 / 3D 体块？
- [ ] 沉浸页是否整屏 `{colors.containerBpDefault}`，深底文字 / 波形是否用 `{colors.textBtOnDark}`？

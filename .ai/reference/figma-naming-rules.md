# Figma 端命名规范

> Skill 在导出阶段会严格按这套规范校验。不规范的图标会被报出来,让设计师在 Figma 端改 —— Skill 不自动改名,避免和源失同步。

## 1. Component Set 命名

每个图标在 Figma 里是一个 **Component Set**,命名格式:

```
icon/<category>-<name>
```

示例:
- `icon/system-chevron-right`
- `icon/system-check`
- `icon/business-meeting`
- `icon/business-logo-chatgpt`

规则:
- 全小写,kebab-case 分词
- 第一段 `icon/` 是固定前缀(Figma 内部组织用,不影响导出)
- 第二段必须以 category 的 prefix 开头(`system-` / `business-` / `business-logo-`)
- 不允许:大写、空格、下划线、中文、表情符号

## 2. Variants(变体)命名

### 基础尺寸图标

四档尺寸,key 必须叫 `Size`,value 是数字:

```
Size=16
Size=20
Size=24
Size=32
```

❌ 错误示范:
- `Size=Size2`(无意义的 value)
- `Size2=24`(错误的 key)
- `Property 1=Default`(默认名没改)
- `size=16`(小写 key)

### 带状态图标

两个 key:`Size` + `State`,value 用 kebab-case:

```
Size=24, State=unchecked
Size=24, State=checked
Size=24, State=checked-muted
```

### 默认变体

如果只有一个变体,也要显式写出:

```
Size=24
```

而不是留默认的 `Property 1=Default`。

## 3. Board 展示 item

每个图标在展示 Board 上是一个 item,结构:

```
item/<category>-<name>             ← 300×64 Frame
├── preview/<category>-<name>      ← 64×64 容器(白底,1px #D1D9E3 边框,16px 圆角)
│   └── <component instance>       ← 24×24 实例,居中 x=20 y=20
└── text/<category>-<name>         ← 220×35,x=80 y=14.5
    ├── semantic/<name>            ← Inter Medium 13px,#1A1A1A,语意名
    └── system-name/<name>         ← Inter Regular 11px,#737373,SVG 文件名
```

Skill 整批同步时(`mode=full`),会扫这个 Board 取所有 `<component instance>` 节点,**不是** Component Set 本身。

## 4. 节点 ID 的获取

- Figma URL:`figma.com/design/<fileKey>/<file-name>?node-id=1234-5678`
- URL 里 node-id 的横线 `-` 在 API 里要换成冒号 `:`(`1234:5678`)
- Skill 内部统一用冒号格式

## 5. Business 图标的额外约束

Business 图标必须包含 SVG 噪点滤镜定义。导出后 Skill 会用 `unify-noise-filter` 后处理统一参数:

- `<feTurbulence baseFrequency="4 4" ... />`
- `<feFlood flood-color="rgba(0,0,0,0.10)" ... />`

如果你的 Business 图标设计阶段就没有噪点(纯渐变),Skill 不会自动加 —— 这是设计层面的选择,需要在 Figma 里加好。

## 6. Logo 图标的特殊性

Logo 类是第三方品牌(ChatGPT、Gemini、Claude 等),格式上:
- 命名前缀 `business-logo-`
- Figma Component Set 里的内容是品牌方原始 logo(不应用 PA 视觉风格)
- 导出为 PNG @2x(避免 SVG 嵌入 raster image 的兼容问题)
- 不入项目注册表(`registry: null`),消费端用 `<img src=... />` 引用

## 7. 不规范的典型例子

| 错误 | 问题 | 应改为 |
|------|------|--------|
| `icon/System-Close` | 大写 | `icon/system-close` |
| `icon/system close` | 空格 | `icon/system-close` |
| `Size=24 State=State6` | State value 无意义 | `Size=24, State=unchecked`(或具体语义) |
| `Property 2=Property 25/kk` | 多余 property,value 是临时 ID | 删掉多余 property,只留 `Size` |
| `business-Logo-ChatGPT` | 大写 + 错误前缀格式 | `business-logo-chatgpt` |

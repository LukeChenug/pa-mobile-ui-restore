# Icon Sync — Figma → 项目图标同步

> 本文档是给 AI Agent 读的 SOP（标准操作流程）。无论你是 Claude Code、Cursor、Copilot、Windsurf 还是其他 AI 工具，按这份文档执行即可完成图标同步。

**两个 Skill 的分工**:
- `icon-organize.md` → Figma 内部整理（命名、变体、Board 排列、参数统一）
- `icon-sync.md`（本文档）→ Figma → 项目代码同步（导出、落盘、注册表、漂移检测）

```
设计师画图标 → [icon-organize] → Figma 图标库规范化 → [icon-sync] → 项目代码
```

## 前置条件

**在做任何动作之前**:

### 1. 读取配置

在项目根目录读取 `.iconrc.json`。不存在则停下来，引导用户参考 `.ai/reference/iconrc-example.jsonc` 初始化。

### 2. 确认 Figma 访问方式

读取 `.iconrc.json` 的 `figma.tokenEnv` 字段拿到环境变量名（默认 `FIGMA_TOKEN`），检查是否有值。

**两种导出模式**:

| 模式 | 速度 | 需要配置 | 适用场景 |
|---|---|---|---|
| **REST API**（推荐） | 90+ 图标几秒搞定 | 一次性 export `FIGMA_TOKEN` | 整批同步、首次建库、大量更新 |
| **MCP / 插件 fallback** | 逐个图标，分钟级 | 零配置（沿用 AI 工具已有的 Figma 集成） | 只同步 1-5 个图标的小补丁 |

**如何生成 Personal Access Token（30 秒）**:
1. 打开 https://www.figma.com/settings/security
2. **Personal access tokens** → **Generate new token**
3. 名字随便起（如 `icon-sync`），权限勾 `File content: Read-only`
4. 复制 `figd_xxxxxx`（只显示一次，务必存好）
5. 终端执行:
   ```bash
   echo 'export FIGMA_TOKEN=figd_xxxxxx' >> ~/.zshrc
   source ~/.zshrc
   ```

**决策树**:
- 有 token → 走 REST API
- 无 token + 整批同步 → 强烈建议先设 token
- 无 token + 只同步几个 → 走 MCP/插件 fallback

**安全规则**: 绝对不要把 token 写进配置文件、代码、或聊天日志。只走环境变量。

### 3. 确认同步范围

问用户: 整批同步（full）还是定向同步（targeted，指定 node IDs 或文件名）？

---

## 执行步骤

### Step 1 — 解析 .iconrc.json

关键字段:
- `figma.fileKey` — Figma 文件标识
- `categories[]` — 每类资源配置（name / prefix / out / registry / format / allowColor / postProcess）
- `wrapper` — 项目里的 SVG wrapper 组件信息

### Step 2 — 获取 Figma 节点列表

**整批模式**: 用 Figma API 或 MCP 拿 Board 下所有子节点，过滤出 icon instance 节点。

**定向模式**: 用户给的 node IDs 直接用。

**关键避坑**: 不要导出 Component Set 整体（会拿到所有 variants 合并的怪图），一定要导出具体的 instance 节点（`Size=24` 变体）。

**反查图标名**: 如果拿到的节点 `name` 只是 `"Size=24"`（type=COMPONENT），需要用 `/v1/files/{key}/components` API 查 `containing_frame.containingComponentSet.name`，得到如 `icon/system-calendar`，去掉 `icon/` 前缀 + 加后缀 → `system-calendar.svg`。

### Step 3 — 批量导出

**REST API 模式**:
```bash
# SVG
curl -s "https://api.figma.com/v1/images/${FILE_KEY}?ids=${IDS}&format=svg" \
  -H "X-Figma-Token: $FIGMA_TOKEN"

# PNG（logo 类）
curl -s "https://api.figma.com/v1/images/${FILE_KEY}?ids=${IDS}&format=png&scale=2" \
  -H "X-Figma-Token: $FIGMA_TOKEN"
```

响应 JSON 的 `images` 字段里每个 node ID 对应一个短期下载 URL，再 `curl -s -o` 拉文件。一次最多约 100 个节点，超过要分批。`images[nodeId]` 为 `null` 时重试一次。

**MCP/插件 fallback 模式**:
逐节点调用 AI 工具的 Figma 集成获取 asset URL，然后下载。超过 10 个节点时建议切换到 REST API。

### Step 4 — 命名规范化

文件名必须满足:
- 全小写 kebab-case
- 以 category 的 `prefix` 开头（`system-` / `business-` / `business-logo-`）
- 后缀匹配 `format`（`.svg` 或 `.png`）
- 不含空格、大写、中文、下划线

不合规的文件名**报错让用户在 Figma 端改**，不要自动改名（会和 Figma 失同步）。

### Step 5 — 后处理

读取 category 的 `postProcess[]` 数组，依次执行:

- **`unify-noise-filter`**: 统一噪点参数。`feFlood` 的 `flood-color` 统一为 `"rgba(0,0,0,0.10)"`。`feTurbulence` 的 `baseFrequency` 按 viewBox 尺寸区分:
  - **business**（viewBox=24）: `baseFrequency="4 4"`
  - **illust**（viewBox=80）: `baseFrequency="15 15"`
  - 通用公式: 尺寸越大频率越高，确保视觉噪点颗粒一致

  ```bash
  # business (viewBox=24)
  sed -i '' -E 's/(feTurbulence[^>]*baseFrequency=)"[^"]*"/\1"4 4"/g' "$file"
  # illust (viewBox=80)
  sed -i '' -E 's/(feTurbulence[^>]*baseFrequency=)"[^"]*"/\1"15 15"/g' "$file"
  # 通用
  sed -i '' -E 's/(feFlood[^>]*flood-color=)"[^"]*"/\1"rgba(0,0,0,0.10)"/g' "$file"
  ```

### Step 6 — 写入项目

按 category 的 `out` 路径写文件。覆盖已存在的同名文件（同步的预期行为）。

### Step 7 — 更新注册表

仅当 category 的 `registry` 不为 `null` 时执行:

1. 读 `registry` 指向的文件（当前为 `src/pages/ui-component/iconLibrary/registry/system-entries.ts` 或 `business-entries.ts`）
2. 定位数组 `registryArrayName`（`PA_SYSTEM_ICON_LIBRARY_ENTRIES` / `PA_BUSINESS_ICON_LIBRARY_ENTRIES`）
3. 追加新条目:
   ```ts
   { id: 'PaIconChevronRight', label: 'Chevron Right', libraryAssetPath: 'system-chevron-right.svg' }
   ```
   - `id`: 用 `componentNamePrefix`（配置里的）+ PascalCase(去掉 prefix 后的文件主名)
   - `label`: PascalCase 反推空格分词
   - `libraryAssetPath`: 只是文件名，不带目录
4. 已有条目不重复追加
5. 注册表仅含预览元数据（`id` / `label` / `libraryAssetPath`），业务引用用 `HojoRemoteSvgIcon` + `/assets/pa/icon/...`（见 `iconLibrary/registry/`）

### Step 8 — 漂移检测报告

输出:
```
[system] 同步完成
  ✓ 拉取成功: 87
  ✗ 拉取失败: 0
  + 新增注册表条目: 3
  ⚠ 文件夹有但注册表缺(orphan): 5
  ⚠ 注册表有但文件缺(missing): 0
  ⚠ 命名不规范: 0
```

把决策权交回用户（补录 orphan？删孤儿文件？），不自动判断。

### Step 9 — 验证

提醒用户:
- 启动 dev server，访问图标库展示页肉眼检查
- Business 噪点核验: `grep -l 'baseFrequency="4 4"' <out-business>/*.svg | wc -l` 应等于总数
- Illust 噪点核验: `grep -l 'baseFrequency="15 15"' <out-illust>/*.svg | wc -l` 应等于总数

---

## 禁止事项

- ❌ 导出 Component Set 整体 → ✅ 导出具体 instance 节点
- ❌ Token 写进配置文件/日志 → ✅ 只走环境变量
- ❌ Business 图标加 `color` prop → ✅ `allowColor: false` 的类别不加 color
- ❌ 自动改 Figma 不规范命名 → ✅ 报错让用户在 Figma 端改
- ❌ 生成 React 组件文件 → ✅ 只写 SVG + 注册表的 `libraryAssetPath`
- ❌ 碰 `components/ui/pa-icons` 下历史注册表 / `paths.ts` / `icon-library-tiers.ts` 等遗留文件（注册表已迁至 `iconLibrary/registry/`）

---

## 在不同 AI 工具中使用

| 工具 | 如何引用本文档 |
|---|---|
| Claude Code | `/icon-sync`（自动加载） |
| Cursor | `@icon-sync`（`.cursor/skills/icon-sync`）或 `@pa-omni-ui/.ai/icon-sync.md` |
| Copilot Chat | `#file:pa-omni-ui/.ai/icon-sync.md` |
| Windsurf | `@pa-omni-ui/.ai/icon-sync.md` 或粘贴到 Rules |
| 其他 | 把本文件内容粘贴到对话上下文中 |

---

## 配置参考

- 配置示例: [.ai/reference/iconrc-example.jsonc](.ai/reference/iconrc-example.jsonc)
- Figma 命名规范: [.ai/reference/figma-naming-rules.md](.ai/reference/figma-naming-rules.md)
- 噪点参数详解: [.ai/reference/post-process-noise.md](.ai/reference/post-process-noise.md)

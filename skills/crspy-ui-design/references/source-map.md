# Crspy 规范读取地图

## 事实源优先级

1. 中文主规范：`Crspy/Crspy DesignSystem-CN-v1.0.md`
2. 英文主规范：`Crspy/Crspy DesignSystem-Default.md`
3. Skill 内置快照：`references/design-system-cn.md` 和 `references/design-system-en.md`

在源仓库内运行时，优先读取与用户语言匹配的主规范。在仓库外独立安装使用时，读取 Skill 内置快照。若中英文主规范存在冲突，以中文版 v1.0 为事实主版，并向用户指出差异。

## 章节路由

| 需要解决的问题 | 读取章节 |
| --- | --- |
| Token 与准确数值 | §0 Design Tokens |
| 视觉气质与品牌行为 | §1–§3 |
| 布局、Agent Rail 与图标 | §4 |
| 表面层级与分割线 | §5 |
| 组件结构与变体 | §6 |
| 页面模式选择与标准样板 | §7 |
| 全局约束强度 | §8 MUST / SHOULD / NEVER / AVOID |
| 生成判断与迭代方法 | §9 Agent Prompt Guide |
| 最终合规检查 | §10 Pre-output Checklist |

执行生成任务时，始终读取 §0、§1、§4、§8、§10，并补充读取相关的 §6 与 §7。执行设计系统评审时，读取与被评审对象有关的全部章节。

## 读取策略

- 从业务目标和组件语义开始，不从样板构图开始。
- 判断信息结构后，再读取对应的 §7 页面样板。
- 优先搜索标题或 Token 名，不加载无关样板内容。
- 同一规则重复出现时，优先遵循更具体的组件或模式规则；约束强度以 §8 为准。

## 资产规则

官方图标源为规范 §4.6 链接的 Hojo-Pa-Library。按照规范定义的语义分工使用 System、Business 和 Illust 三类资产。

- System：通用 UI 操作图标。
- Business：产品业务概念和 Agent 能力图标。
- Illust：已批准的空状态或表达性场景插画。
- 品牌 Logo 和专属 Agent 图标保持原样，不要改色。
- 仅通用 System 图标可使用规范定义的 Remix fallback（兜底）。
- 缺少 Business 或 Illust 资产时，不要用 Remix 或临时自绘图形冒充。
- 只有存在已批准的 Crspy / Hojo pattern 时，才使用表达业务语义的卡片底纹；否则保持灰色业务对象卡纯净。

当前 Skill 只负责资产路由，没有把完整 Figma Library 打包进来。无法访问的资产应视为不可用，不代表可以重新绘制。

## 同步方式

Skill 内的设计系统文件是自动生成的快照。在仓库根目录运行：

```bash
skills/crspy-ui-design/scripts/sync-specs.sh
```

脚本会复制中英文主规范，并刷新 `references/spec-snapshot.sha256`。不要直接编辑 Skill 内的规范快照。

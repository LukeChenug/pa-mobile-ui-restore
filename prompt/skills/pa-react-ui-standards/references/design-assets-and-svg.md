# 设计资产与 SVG 规范

用于 design-to-code 页面还原时，确保资源在各环境稳定可用。

## 图标选用顺序（与主技能一致）

- **PA 图标库资产**：先查 `src/pages/ui-component/iconLibrary/registry/` 或图标库预览页 → 用 `HojoRemoteSvgIcon` + `/assets/pa/icon/...`。**禁止** `@/components/ui/pa-icons`。
- **有 Figma / 设计稿（还原）**：优先设计稿图标 → 自包含 SVG 落盘（见下文）→ 禁止临时 URL。  
- **无设计稿（vibe coding）**：优先本项目已有资源（`public/assets/`、`assets/global-img/pa/` 等）→ 最后再用 `@ant-design/icons`。  

详细说明见 `references/icon-library.md` 与主技能 `SKILL.md`「图标选用策略」。

## 资源来源硬约束（必须）

- 禁止在业务页面、样式、SVG 中引用 `localhost`、`127.0.0.1`、设计工具临时端口地址。
- 设计资源必须先落盘到仓库，再使用项目相对路径引用（推荐 `public/assets/...`）。
- 提交前必须验证资源在“断开设计工具服务”后仍可显示。

## 路径与命名建议

- 目录按业务域组织，如：`public/assets/meeting-record/`。
- 文件名使用小写 kebab-case，例如：`speaker-avatar.png`、`record-waveform.svg`。
- 避免无语义文件名（如 `image-1.png`、`group-final-final.svg`）。

## SVG 可移植规范（必须）

- 关键 UI 资产（头像、波形、图标）禁止依赖外链子 SVG（如 `<image href="./xxx.svg">`）。
- 优先使用自包含 SVG（路径、形状、渐变、滤镜均内联）。
- 若必须引用外部位图，确保路径在构建产物中稳定且可被缓存策略正确命中。

## 交付清单

- 新增/替换资源列表（路径 + 用途）。
- 页面中资源引用路径清单。
- SVG 是否自包含的结论（是/否 + 例外说明）。

# PA 图标库（iconLibrary）

图标预览、注册表与业务引用均以 `src/pages/ui-component/iconLibrary/` 为准。**禁止**通过 `@/components/ui/pa-icons` 查找或引用图标资产。

## 注册表与工具

路径：`src/pages/ui-component/iconLibrary/registry/`

```ts
import {
  PA_SYSTEM_ICON_LIBRARY_ENTRIES,
  PA_BUSINESS_ICON_LIBRARY_ENTRIES,
  getIconAssetSrc,
  type IIconLibraryEntry,
} from '@/pages/ui-component/iconLibrary/registry';
```

| 导出 | 用途 |
| --- | --- |
| `PA_SYSTEM_ICON_LIBRARY_ENTRIES` | System 图标清单（`id` / `label` / `libraryAssetPath`） |
| `PA_BUSINESS_ICON_LIBRARY_ENTRIES` | Business 图标清单 |
| `getIconAssetSrc` | 将 `public/assets` 相对路径转为 `/assets/...` URL（路径段 encode） |
| `IIconLibraryEntry` | 注册表条目类型 |

入库配置见项目根 `.iconrc.json`：`registry` 指向 `registry/system-entries.ts` 与 `registry/business-entries.ts`。

## 业务页引用方式

渲染组件统一用 **`HojoRemoteSvgIcon`**（`@/components/ui/HojoRemoteSvgIcon`），按注册表 `libraryAssetPath` 拼 URL。

### System（可附 `color`）

```tsx
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';

// libraryAssetPath 例：'system-close.svg'
const url = `/assets/pa/icon/system/${libraryAssetPath}`;

<HojoRemoteSvgIcon url={url} color="var(--icon-primary)" style={{ fontSize: 24 }} />
```

- 默认语境：**24px** + `var(--icon-primary)`
- 稿面尺寸/颜色不同 → 在调用处改 `style.fontSize` / `color` / `className`，**勿**改注册表或组件默认值

### Business（禁止附 `color`）

```tsx
const url = `/assets/pa/icon/business/${libraryAssetPath}`;

<HojoRemoteSvgIcon url={url} style={{ fontSize: 24 }} />
```

### Illust / Logo

清单在 `iconLibrary/index.tsx` 的 `ILLUST_ITEMS` / `LOGO_ITEMS`；URL 分别为 `/assets/pa/icon/illust/`、`/assets/pa/icon/business/`。

### Motion（Lottie JSON）

```tsx
import { getIconAssetSrc } from '@/pages/ui-component/iconLibrary/registry';

// 例：'pa/motion/motion-ai.json'
const src = getIconAssetSrc(lottiePath);
```

条目见 `iconLibrary/motion-tiles.tsx` 的 `MOTION_LIBRARY_ITEMS`。

## 查找图标

1. 打开图标库页（路由 `icon-library`）或读 `registry/*-entries.ts`
2. 用 `id` / `label` / 文件名检索
3. 复制预览页生成的 `HojoRemoteSvgIcon` snippet，或按上节拼 `url`

## 入库（新增图标）

- **Figma 同步**：走 `icon-sync` skill，更新 `registry/*.ts`（见 `.iconrc.json`）
- **本地 dev 上传**：图标库页 `IconIntakeUploader`（仅 `NODE_ENV === 'development'`）

新条目格式：

```ts
{ id: 'PaIconFoo', label: 'Foo', libraryAssetPath: 'system-foo.svg' }
```

`id` 与历史 `PaIcon*` / `PaBizIcon*` 命名保持一致，便于检索；业务实现仍用 `HojoRemoteSvgIcon` + `/assets/...`，**不**再 `import` `pa-icons`。

## 自检

- 是否从 `iconLibrary/registry` 或图标库页确认过 `libraryAssetPath`？
- System 是否按需传 `color`？Business 是否**未**传 `color`？
- 是否使用 `HojoRemoteSvgIcon`，而非 `@/components/ui/pa-icons` 的 `PaIcon*` / `getPaIconAssetSrc`？

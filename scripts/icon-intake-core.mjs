// @ts-check
/**
 * Icon Intake — 本地 SVG 入库核心逻辑（无服务依赖，可被 dev-server 接口或命令行复用）。
 *
 * 职责：把一批"已规范命名"的 SVG，按 .iconrc.json 规则分类、校验、后处理、落盘、更新注册表。
 * 设计目标对齐 .ai/icon-sync.md 的 Step 4-9，只是来源从 Figma 换成本地上传的文件内容。
 *
 * 约定（与 SOP 一致）：
 *  - 不自动改不规范文件名 → 报错让设计师在导出端改
 *  - 同名覆盖 → 直接覆写落盘文件，注册表已有条目则保持不变
 *  - 只写 { id, label, libraryAssetPath } 到注册表，不生成 .tsx
 *  - illust / logo 类 registry 为 null → 只落盘，不动注册表
 */

import fs from 'node:fs';
import path from 'node:path';

/** 读取并解析 .iconrc.json */
export function loadIconrc(projectRoot) {
  const p = path.join(projectRoot, '.iconrc.json');
  if (!fs.existsSync(p)) {
    throw new Error('.iconrc.json 不存在，无法入库。请先在项目根目录配置。');
  }
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

/**
 * 按文件名前缀匹配类别。最长前缀优先，避免 business- 抢走 business-logo-。
 * @returns {object|null} 命中的 category 配置，未命中返回 null
 */
export function matchCategory(fileName, categories) {
  const hit = categories
    .filter((c) => fileName.startsWith(c.prefix))
    .sort((a, b) => b.prefix.length - a.prefix.length)[0];
  return hit ?? null;
}

/** @returns {'.png' | '.json' | '.svg'} */
function categoryExpectedExt(category) {
  if (category.format === 'png') return '.png';
  if (category.format === 'json' || category.name === 'motion') return '.json';
  return '.svg';
}

/**
 * 校验文件名是否规范：全小写 kebab-case、正确后缀、无空格/大写/中文/下划线。
 * @returns {string|null} 不规范返回原因，规范返回 null
 */
export function validateFileName(fileName, category) {
  const ext = categoryExpectedExt(category);
  if (!fileName.toLowerCase().endsWith(ext)) return `后缀应为 ${ext}`;
  const stem = fileName.slice(0, -ext.length);
  if (stem !== stem.toLowerCase()) return '文件名含大写，应全小写';
  if (/\s/.test(stem)) return '文件名含空格';
  if (/_/.test(stem)) return '文件名含下划线，应用连字符 -';
  if (/[^ -~]/.test(stem)) return '文件名含非 ASCII 字符（如中文）';
  if (!/^[a-z0-9-]+$/.test(stem)) return '只允许小写字母、数字、连字符 -';
  return null;
}

/** business / illust 噪点统一后处理。频率取 category.noiseFrequency，默认 "4 4"。 */
export function applyNoiseFilter(svg, category) {
  const freq = category.noiseFrequency || '4 4';
  return svg
    .replace(/(<feTurbulence[^>]*baseFrequency=)"[^"]*"/g, `$1"${freq}"`)
    .replace(/(<feFlood[^>]*flood-color=)"[^"]*"/g, '$1"rgba(0,0,0,0.10)"');
}

/** 基础 SVG 合法性检查（最小成本，不引 svg 解析库） */
function looksLikeSvg(content) {
  return /<svg[\s>]/i.test(content) && /<\/svg>/i.test(content);
}

/** 基础 Lottie JSON 合法性检查 */
function looksLikeLottieJson(content) {
  try {
    const o = JSON.parse(content);
    return o && typeof o === 'object' && (o.v != null || Array.isArray(o.layers) || Array.isArray(o.assets));
  } catch {
    return false;
  }
}

/** kebab → PascalCase，用于注册表 id（去前缀后的主名） */
function toPascalCase(kebab) {
  return kebab
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
}

/** kebab → 空格分词的 Label */
function toLabel(kebab) {
  return kebab
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export { toPascalCase, toLabel, looksLikeSvg };

function readRegistrySource(projectRoot, registryRelPath) {
  const regPath = path.join(projectRoot, registryRelPath);
  if (!fs.existsSync(regPath)) {
    return null;
  }
  return { regPath, src: fs.readFileSync(regPath, 'utf8') };
}

function registryHasAsset(src, fileName) {
  return src.includes(`libraryAssetPath: '${fileName}'`);
}

/** system 图标拆成单色 / 双色两份注册表，入库时按已有条目或 manifest 路由到正确文件 */
function resolveSystemRegistryTarget(projectRoot, category, fileName) {
  const mono = {
    registry: category.registry,
    registryArrayName: category.registryArrayName,
    label: '单色注册表',
  };
  const twoTone = category.twoToneRegistry
    ? {
        registry: category.twoToneRegistry,
        registryArrayName: category.twoToneRegistryArrayName,
        label: '双色注册表',
      }
    : null;

  if (!twoTone) {
    return mono;
  }

  const twoToneFile = readRegistrySource(projectRoot, twoTone.registry);
  if (twoToneFile && registryHasAsset(twoToneFile.src, fileName)) {
    return twoTone;
  }

  const monoFile = readRegistrySource(projectRoot, mono.registry);
  if (monoFile && registryHasAsset(monoFile.src, fileName)) {
    return mono;
  }

  const manifestRel = category.twoToneManifest;
  if (manifestRel) {
    const manifestPath = path.join(projectRoot, manifestRel);
    if (fs.existsSync(manifestPath)) {
      try {
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        const stem = fileName.replace(/\.svg$/i, '');
        if (Array.isArray(manifest) && manifest.some((item) => item?.slug === stem)) {
          return twoTone;
        }
      } catch {
        // manifest 解析失败时回退单色注册表
      }
    }
  }

  return mono;
}

function appendRegistryEntry(projectRoot, category, fileName, target) {
  const regFile = readRegistrySource(projectRoot, target.registry);
  if (!regFile) {
    return { added: false, reason: `注册表文件不存在: ${target.registry}` };
  }

  if (registryHasAsset(regFile.src, fileName)) {
    return { added: false, reason: `${target.label}已有同名条目` };
  }

  const stem = fileName.replace(/\.svg$/i, '').slice(category.prefix.length);
  const id = `${category.componentNamePrefix}${toPascalCase(stem)}`;
  const label = toLabel(stem);
  const line = `  { id: '${id}', label: '${label}', libraryAssetPath: '${fileName}' },`;

  const arrStart = regFile.src.indexOf(`${target.registryArrayName}`);
  if (arrStart === -1) {
    return { added: false, reason: `找不到数组 ${target.registryArrayName}` };
  }
  const openIdx = regFile.src.indexOf('[', arrStart);
  const closeIdx = regFile.src.indexOf('\n];', openIdx);
  if (openIdx === -1 || closeIdx === -1) {
    return { added: false, reason: '注册表数组结构异常，无法定位插入点' };
  }

  const before = regFile.src.slice(0, closeIdx);
  const after = regFile.src.slice(closeIdx);
  fs.writeFileSync(regFile.regPath, `${before}\n${line}${after}`, 'utf8');
  return { added: true, registryLabel: target.label };
}

function appendLogoRegistryEntry(projectRoot, category, fileName) {
  const target = {
    registry: category.registry,
    registryArrayName: category.registryArrayName,
    label: 'Logo 注册表',
  };
  const regFile = readRegistrySource(projectRoot, target.registry);
  if (!regFile) {
    return { added: false, reason: `注册表文件不存在: ${target.registry}` };
  }

  if (registryHasAsset(regFile.src, fileName)) {
    return { added: false, reason: `${target.label}已有同名条目` };
  }

  const stem = fileName.replace(/\.svg$/i, '');
  const labelPart = stem.slice(category.prefix.length);
  const id = stem;
  const label = toLabel(labelPart);
  const line = `  { id: '${id}', label: '${label}', libraryAssetPath: '${fileName}' },`;

  const arrStart = regFile.src.indexOf(`${target.registryArrayName}`);
  if (arrStart === -1) {
    return { added: false, reason: `找不到数组 ${target.registryArrayName}` };
  }
  const openIdx = regFile.src.indexOf('[', arrStart);
  const closeIdx = regFile.src.indexOf('\n];', openIdx);
  if (openIdx === -1 || closeIdx === -1) {
    return { added: false, reason: '注册表数组结构异常，无法定位插入点' };
  }

  const before = regFile.src.slice(0, closeIdx);
  const after = regFile.src.slice(closeIdx);
  fs.writeFileSync(regFile.regPath, `${before}\n${line}${after}`, 'utf8');
  return { added: true, registryLabel: target.label };
}

/**
 * 更新注册表/展示数组。
 * - System/Business/Logo: 在 registryArrayName 数组末尾追加 { id, label, libraryAssetPath }
 * - Illust: 在展示页的 ILLUST_ITEMS 数组末尾追加 { id, label, file }
 * @returns {{ added: boolean, reason?: string, registryLabel?: string }}
 */
export function updateRegistry(projectRoot, category, fileName) {
  if (!category.registry) {
    if (category.name === 'illust') {
      return updateDisplayArray(projectRoot, category, fileName);
    }
    if (category.name === 'motion') {
      return updateMotionArray(projectRoot, category, fileName);
    }
    return { added: false, reason: '该类别无注册表' };
  }

  if (category.name === 'logo') {
    return appendLogoRegistryEntry(projectRoot, category, fileName);
  }

  const target =
    category.name === 'system'
      ? resolveSystemRegistryTarget(projectRoot, category, fileName)
      : {
          registry: category.registry,
          registryArrayName: category.registryArrayName,
          label: '注册表',
        };

  return appendRegistryEntry(projectRoot, category, fileName, target);
}

/**
 * 更新 illust 展示页的硬编码数组（ILLUST_ITEMS）。
 * 数组在 src/pages/ui-component/iconLibrary/index.tsx，格式: { id, label, file }
 */
function updateDisplayArray(projectRoot, category, fileName) {
  const pagePath = path.join(projectRoot, 'src/pages/ui-component/iconLibrary/index.tsx');
  if (!fs.existsSync(pagePath)) {
    return { added: false, reason: '图标库展示页文件不存在' };
  }
  const src = fs.readFileSync(pagePath, 'utf8');

  // 根据类别确定数组名
  const arrayName = 'ILLUST_ITEMS';

  // 已存在则跳过
  if (src.includes(`file: '${fileName}'`)) {
    return { added: false, reason: `${arrayName} 已有同名条目` };
  }

  // 生成条目: { id: 'illust-xxx', label: 'Xxx', file: 'illust-xxx.svg' }
  const stem = fileName.replace(/\.(svg|png)$/i, '');
  const labelPart = stem.slice(category.prefix.length); // 去掉 illust- / business-logo-
  const id = stem;
  const label = toLabel(labelPart);
  const line = `  { id: '${id}', label: '${label}', file: '${fileName}' },`;

  // 定位数组: const ILLUST_ITEMS = [ ... ];  或带类型标注 const LOGO_ITEMS: {...}[] = [
  const declRe = new RegExp(`const\\s+${arrayName}\\b[^=]*=\\s*\\[`);
  const declMatch = declRe.exec(src);
  if (!declMatch) {
    return { added: false, reason: `找不到数组 ${arrayName}` };
  }
  const arrStart = declMatch.index;
  const openIdx = src.indexOf('[', arrStart + declMatch[0].length - 1);
  const closeIdx = src.indexOf('\n];', openIdx);
  if (openIdx === -1 || closeIdx === -1) {
    return { added: false, reason: `${arrayName} 数组结构异常` };
  }

  const before = src.slice(0, closeIdx);
  const after = src.slice(closeIdx);
  const next = `${before}\n${line}${after}`;
  fs.writeFileSync(pagePath, next, 'utf8');
  return { added: true };
}

/**
 * 更新 Motion 展示数组（MOTION_LIBRARY_ITEMS）。
 * 数组在 src/pages/ui-component/iconLibrary/motion-tiles.tsx，格式: { id, label, lottiePath }
 */
function updateMotionArray(projectRoot, category, fileName) {
  const tilesPath = path.join(projectRoot, 'src/pages/ui-component/iconLibrary/motion-tiles.tsx');
  if (!fs.existsSync(tilesPath)) {
    return { added: false, reason: 'Motion 展示文件不存在' };
  }
  const src = fs.readFileSync(tilesPath, 'utf8');
  const lottiePath = `pa/motion/${fileName}`;

  if (src.includes(`lottiePath: '${lottiePath}'`)) {
    return { added: false, reason: 'MOTION_LIBRARY_ITEMS 已有同名条目' };
  }

  const stem = fileName.replace(/\.json$/i, '');
  const id = stem;
  const label = toLabel(stem.slice(category.prefix.length));
  const line = `  { id: '${id}', label: '${label}', lottiePath: '${lottiePath}' },`;

  const declRe = /export const MOTION_LIBRARY_ITEMS\b[^=]*=\s*\[/;
  const declMatch = declRe.exec(src);
  if (!declMatch) {
    return { added: false, reason: '找不到数组 MOTION_LIBRARY_ITEMS' };
  }
  const arrStart = declMatch.index;
  const openIdx = src.indexOf('[', arrStart + declMatch[0].length - 1);
  const closeIdx = src.indexOf('\n];', openIdx);
  if (openIdx === -1 || closeIdx === -1) {
    return { added: false, reason: 'MOTION_LIBRARY_ITEMS 数组结构异常' };
  }

  const before = src.slice(0, closeIdx);
  const after = src.slice(closeIdx);
  const next = `${before}\n${line}${after}`;
  fs.writeFileSync(tilesPath, next, 'utf8');
  return { added: true };
}

/**
 * 处理单个上传文件。
 * @param {string} projectRoot
 * @param {object} iconrc
 * @param {{ name: string, content: string }} file
 * @returns {object} 单条处理报告
 */
export function intakeOne(projectRoot, iconrc, file) {
  const fileName = path.basename(file.name); // 防 ../ 路径穿越
  const report = { file: fileName, status: 'ok', messages: [] };

  const category = matchCategory(fileName, iconrc.categories);
  if (!category) {
    report.status = 'error';
    report.messages.push('文件名前缀未匹配任何类别（system-/business-/illust-/business-logo-/motion-）');
    return report;
  }
  report.category = category.name;

  const nameErr = validateFileName(fileName, category);
  if (nameErr) {
    report.status = 'error';
    report.messages.push(`命名不规范：${nameErr}`);
    return report;
  }

  if (category.format === 'json' || category.name === 'motion') {
    if (!looksLikeLottieJson(file.content)) {
      report.status = 'error';
      report.messages.push('不是合法的 Lottie JSON 内容');
      return report;
    }
  } else if (category.format !== 'png' && !looksLikeSvg(file.content)) {
    report.status = 'error';
    report.messages.push('不是合法的 SVG 内容');
    return report;
  }

  // 落盘路径严格限定在 category.out 内
  const outDir = path.join(projectRoot, category.out);
  const outPath = path.join(outDir, fileName);
  if (!outPath.startsWith(path.resolve(outDir) + path.sep)) {
    report.status = 'error';
    report.messages.push('非法输出路径');
    return report;
  }

  const existed = fs.existsSync(outPath);

  let { content } = file;
  if (Array.isArray(category.postProcess) && category.postProcess.includes('unify-noise-filter')) {
    content = applyNoiseFilter(content, category);
    report.messages.push('已统一噪点参数');
  }

  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(outPath, content, 'utf8');
  report.messages.push(
    existed ? `同名文件已存在，已覆盖 ${category.out}/${fileName}` : `已写入 ${category.out}/${fileName}`,
  );

  // 更新注册表（system/business）或展示数组（illust/logo）
  const reg = updateRegistry(projectRoot, category, fileName);
  const target = category.registry ? reg.registryLabel || '注册表' : '展示列表';
  if (reg.added) report.messages.push(`${target} +1`);
  else report.messages.push(`${target}未变更：${reg.reason}`);
  report.registryAdded = reg.added;

  return report;
}

/** 批量处理 */
export function intakeBatch(projectRoot, files) {
  const iconrc = loadIconrc(projectRoot);
  const results = files.map((f) => intakeOne(projectRoot, iconrc, f));
  const summary = {
    total: results.length,
    ok: results.filter((r) => r.status === 'ok').length,
    skipped: results.filter((r) => r.status === 'skipped').length,
    error: results.filter((r) => r.status === 'error').length,
  };
  return { summary, results };
}

// @ts-check
/**
 * Icon Rename — 图标重命名核心逻辑（dev-only，可被 dev-server 接口复用）。
 *
 * 设计目标：设计师在图标库预览弹窗里「只改名称、不改格式」地重命名一个图标，
 * 然后提交 codeup，由研发统一管理。
 *
 * 约束（与 .iconrc.json / icon-intake-core 对齐）：
 *  - 只改文件名的「主名称」部分；前缀与后缀（.svg / .json）锁定
 *  - 新名称仍须满足 kebab-case 规范（复用 validateFileName）
 *  - 同步：① 重命名磁盘文件 ② 更新注册表 / illust / motion 数组条目
 *  - 自动替换全仓库引用（业务页硬编码路径 + pa-icons 旧库的 libraryAssetPath）
 *  - 支持 dryRun：只预检、返回受影响引用清单，不写盘
 */

import fs from 'node:fs';
import path from 'node:path';
import { loadIconrc, matchCategory, validateFileName, toPascalCase, toLabel } from './icon-intake-core.mjs';

/** 展示页目录（注册表 + ILLUST / MOTION 数组），引用扫描时排除，单独处理 */
const ICON_LIBRARY_DIR = 'src/pages/ui-component/iconLibrary';
const ILLUST_PAGE_REL = `${ICON_LIBRARY_DIR}/index.tsx`;
const MOTION_PAGE_REL = `${ICON_LIBRARY_DIR}/motion-tiles.tsx`;

/** 引用扫描的文本文件白名单后缀 */
const SCAN_EXTS = new Set(['.ts', '.tsx', '.js', '.jsx', '.html', '.less', '.css', '.md', '.json']);
/** 引用扫描时跳过的目录 */
const SKIP_DIRS = new Set(['node_modules', '.git', '.specstory', '.tmp', 'dist', 'build']);

function categoryExt(category) {
  if (category.format === 'json' || category.name === 'motion') return '.json';
  if (category.format === 'png') return '.png';
  return '.svg';
}

/** 按类别计算新 id（保持各注册表既有命名规则） */
function computeNewId(categoryName, newStem, newFileNoExt) {
  if (categoryName === 'system') return `PaIcon${toPascalCase(newStem)}`;
  if (categoryName === 'business') return `PaBizIcon${toPascalCase(newStem)}`;
  // logo / illust / motion：id 即去扩展名的完整文件名
  return newFileNoExt;
}

function anchorKeyFor(category) {
  if (category.name === 'illust') return 'file';
  if (category.name === 'motion') return 'lottiePath';
  return 'libraryAssetPath';
}

/** 注册表 / 展示数组里锚点字段的值（motion 为 pa/motion/*.json） */
function anchorValueFor(category, fileName) {
  if (category.name === 'motion') return `pa/motion/${fileName}`;
  return fileName;
}

/** 该类别受管的「展示侧」文件（注册表 / ILLUST / MOTION 数组），引用扫描需排除 */
function managedFilesFor(projectRoot, category) {
  const files = [];
  if (category.name === 'illust') {
    files.push(path.join(projectRoot, ILLUST_PAGE_REL));
  } else if (category.name === 'motion') {
    files.push(path.join(projectRoot, MOTION_PAGE_REL));
  } else if (category.name === 'system') {
    if (category.registry) files.push(path.join(projectRoot, category.registry));
    if (category.twoToneRegistry) files.push(path.join(projectRoot, category.twoToneRegistry));
  } else if (category.registry) {
    files.push(path.join(projectRoot, category.registry));
  }
  return files;
}

/**
 * 在源码字符串里定位「锚点字段值为 oldAnchorValue」的那一条对象，替换其内的 id 与锚点字段。
 * @returns {{ src: string, replaced: boolean, oldLabel: string|null }}
 */
function replaceEntryInSource(src, anchorKey, oldAnchorValue, newAnchorValue, newId, newLabel) {
  const anchor = `${anchorKey}: '${oldAnchorValue}'`;
  const at = src.indexOf(anchor);
  if (at === -1) return { src, replaced: false, oldLabel: null };

  const objStart = src.lastIndexOf('{', at);
  const objEnd = src.indexOf('}', at);
  if (objStart === -1 || objEnd === -1) return { src, replaced: false, oldLabel: null };

  const objStr = src.slice(objStart, objEnd + 1);
  const labelMatch = objStr.match(/label:\s*'([^']*)'/);
  const oldLabel = labelMatch ? labelMatch[1] : null;

  let nextObj = objStr.replace(anchor, `${anchorKey}: '${newAnchorValue}'`);
  nextObj = nextObj.replace(/id:\s*'[^']*'/, `id: '${newId}'`);
  if (newLabel != null) {
    nextObj = nextObj.replace(/label:\s*'[^']*'/, `label: '${String(newLabel).replace(/'/g, "\\'")}'`);
  }

  const nextSrc = src.slice(0, objStart) + nextObj + src.slice(objEnd + 1);
  return { src: nextSrc, replaced: true, oldLabel };
}

/** 递归收集 src 下可扫描的文本文件 */
function collectScanFiles(dir, acc) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return acc;
  }
  for (const ent of entries) {
    if (ent.isDirectory()) {
      if (SKIP_DIRS.has(ent.name)) continue;
      collectScanFiles(path.join(dir, ent.name), acc);
    } else if (ent.isFile() && SCAN_EXTS.has(path.extname(ent.name))) {
      acc.push(path.join(dir, ent.name));
    }
  }
  return acc;
}

/**
 * 扫描（并可选替换）全仓库对 oldFile 的引用。
 * @returns {{ references: Array<{file:string,count:number}>, replaced: number }}
 */
function scanAndReplaceReferences(projectRoot, oldFile, newFile, { apply, excludeAbs }) {
  const srcRoot = path.join(projectRoot, 'src');
  const files = collectScanFiles(srcRoot, []);
  const exclude = new Set((excludeAbs || []).map((p) => path.resolve(p)));
  const references = [];
  let replaced = 0;

  for (const abs of files) {
    if (exclude.has(path.resolve(abs))) continue;
    let content;
    try {
      content = fs.readFileSync(abs, 'utf8');
    } catch {
      continue;
    }
    if (!content.includes(oldFile)) continue;
    const count = content.split(oldFile).length - 1;
    references.push({ file: path.relative(projectRoot, abs), count });
    if (apply) {
      fs.writeFileSync(abs, content.split(oldFile).join(newFile), 'utf8');
      replaced += count;
    }
  }
  return { references, replaced };
}

/**
 * 重命名单个图标 / 动效 JSON。
 * @param {string} projectRoot
 * @param {{ oldFile: string, newName: string, dryRun?: boolean }} input
 * @returns {object} 处理报告
 */
export function renameIcon(projectRoot, input) {
  const report = { status: 'ok', messages: [], dryRun: Boolean(input?.dryRun) };
  const oldFile = path.basename(String(input?.oldFile || ''));
  const rawNewName = String(input?.newName ?? '').trim();

  if (!oldFile) {
    return { ...report, status: 'error', messages: ['缺少 oldFile'] };
  }
  if (!rawNewName) {
    return { ...report, status: 'error', messages: ['新名称不能为空'] };
  }

  const iconrc = loadIconrc(projectRoot);
  const category = matchCategory(oldFile, iconrc.categories);
  if (!category) {
    return { ...report, status: 'error', messages: ['旧文件名前缀未匹配任何类别'] };
  }
  report.category = category.name;

  const prefix = category.prefix;
  const ext = categoryExt(category);
  if (!oldFile.startsWith(prefix) || !oldFile.toLowerCase().endsWith(ext)) {
    return { ...report, status: 'error', messages: [`旧文件名不符合 ${prefix}*${ext} 格式`] };
  }

  let newName = rawNewName;
  if (newName.startsWith(prefix)) newName = newName.slice(prefix.length);
  if (newName.toLowerCase().endsWith(ext)) newName = newName.slice(0, -ext.length);

  const newFile = `${prefix}${newName}${ext}`;
  const newFileNoExt = newFile.slice(0, -ext.length);

  if (newFile === oldFile) {
    return { ...report, status: 'error', messages: ['名称未发生变化'] };
  }

  const nameErr = validateFileName(newFile, category);
  if (nameErr) {
    return { ...report, status: 'error', messages: [`新命名不规范：${nameErr}`] };
  }

  const outDir = path.join(projectRoot, category.out);
  const oldPath = path.join(outDir, oldFile);
  const newPath = path.join(outDir, newFile);
  if (!newPath.startsWith(path.resolve(outDir) + path.sep)) {
    return { ...report, status: 'error', messages: ['非法目标路径'] };
  }
  if (!fs.existsSync(oldPath)) {
    return { ...report, status: 'error', messages: [`源文件不存在：${category.out}/${oldFile}`] };
  }
  if (fs.existsSync(newPath)) {
    return { ...report, status: 'error', messages: [`目标文件名已存在：${category.out}/${newFile}`] };
  }

  const newId = computeNewId(category.name, newName, newFileNoExt);
  const newLabel = toLabel(newName);
  report.oldFile = oldFile;
  report.newFile = newFile;
  report.newId = newId;
  report.label = newLabel;

  const managed = managedFilesFor(projectRoot, category);
  const anchorKey = anchorKeyFor(category);
  const oldAnchorValue = anchorValueFor(category, oldFile);
  const newAnchorValue = anchorValueFor(category, newFile);

  let registryFile = null;
  let registryHit = false;
  for (const mf of managed) {
    if (!fs.existsSync(mf)) continue;
    const probe = replaceEntryInSource(
      fs.readFileSync(mf, 'utf8'),
      anchorKey,
      oldAnchorValue,
      newAnchorValue,
      newId,
    );
    if (probe.replaced) {
      registryFile = mf;
      registryHit = true;
      break;
    }
  }
  report.registryHit = registryHit;
  report.registryFile = registryFile ? path.relative(projectRoot, registryFile) : null;

  const scan = scanAndReplaceReferences(projectRoot, oldFile, newFile, {
    apply: false,
    excludeAbs: managed,
  });
  report.references = scan.references;
  report.referenceCount = scan.references.reduce((n, r) => n + r.count, 0);

  if (input?.dryRun) {
    report.messages.push(
      `预检：将重命名为 ${newFile}（id=${newId}，展示名=${newLabel}），更新${registryHit ? '展示条目 1 条' : '展示条目 0 条'}，替换业务引用 ${report.referenceCount} 处`,
    );
    return report;
  }

  fs.renameSync(oldPath, newPath);
  report.messages.push(`已重命名 ${category.out}/${oldFile} → ${newFile}`);

  if (registryHit && registryFile) {
    const src = fs.readFileSync(registryFile, 'utf8');
    const out = replaceEntryInSource(src, anchorKey, oldAnchorValue, newAnchorValue, newId, newLabel);
    if (out.replaced) {
      fs.writeFileSync(registryFile, out.src, 'utf8');
      report.messages.push(`已更新条目：${report.registryFile}（id=${newId}，展示名=${newLabel}）`);
    }
  } else {
    report.messages.push('未在注册表/展示数组找到对应条目（仅改文件名与引用）');
  }

  const applied = scanAndReplaceReferences(projectRoot, oldFile, newFile, {
    apply: true,
    excludeAbs: managed,
  });
  report.referencesReplaced = applied.replaced;
  report.messages.push(`已替换业务引用 ${applied.replaced} 处，涉及 ${applied.references.length} 个文件`);

  return report;
}

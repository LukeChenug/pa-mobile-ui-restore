#!/usr/bin/env node
/**
 * 将 system 中不符合「单色可附 color」规则的图标迁移到 business。
 * 用法: node scripts/migrate-system-dual-to-business.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const systemSvgDir = path.join(root, 'public/assets/pa/icon/system');
const businessSvgDir = path.join(root, 'public/assets/pa/icon/business');
const systemCompDir = path.join(root, 'src/components/ui/pa-icons/system');
const businessCompDir = path.join(root, 'src/components/ui/pa-icons/business');

const MIGRATIONS = [
  { slug: 'camera-filled', paIcon: 'PaIconCameraFilled', paBiz: 'PaBizIconCameraFilled', label: 'Camera Filled' },
  { slug: 'file-excel', paIcon: 'PaIconFileExcel', paBiz: 'PaBizIconFileExcel', label: 'File Excel' },
  { slug: 'file-pdf', paIcon: 'PaIconFilePdf', paBiz: 'PaBizIconFilePdf', label: 'File Pdf' },
  { slug: 'file-word', paIcon: 'PaIconFileWord', paBiz: 'PaBizIconFileWord', label: 'File Word' },
  { slug: 'quick-search', paIcon: 'PaIconQuickSearch', paBiz: 'PaBizIconQuickSearch', label: 'Quick Search' },
  { slug: 'scroll', paIcon: 'PaIconScroll', paBiz: 'PaBizIconScroll', label: 'Scroll' },
  { slug: 'source-default', paIcon: 'PaIconSourceDefault', paBiz: 'PaBizIconSourceDefault', label: 'Source Default' },
];

function unifyNoiseFilter(svg) {
  return svg
    .replace(/(<feTurbulence[^>]*baseFrequency=)"[^"]*"/gi, '$1"4 4"')
    .replace(/(<feFlood[^>]*flood-color=)"[^"]*"/gi, '$1"rgba(0,0,0,0.10)"')
    .replace(/(<feFlood[^>]*floodColor=)"[^"]*"/gi, '$1"rgba(0,0,0,0.10)"');
}

function systemTsxToBusinessTsx(content, paIcon, paBiz) {
  let out = content
    .replaceAll("from './defaults'", "from '../system/defaults'")
    .replaceAll("from './PaSystemIconRoot.module.less'", "from '../system/PaSystemIconRoot.module.less'")
    .replaceAll("from './types'", "from '../system/types'")
    .replaceAll(`export const ${paIcon}`, `export const ${paBiz}`)
    .replaceAll('fill="currentColor"', 'fill="#2B2D28"')
    .replaceAll('stroke="currentColor"', 'stroke="#2B2D28"');

  out = unifyNoiseFilter(out);

  // quick-search: 背景圆为固定半透明深色，非 currentColor
  if (paBiz === 'PaBizIconQuickSearch') {
    out = out.replace(
      '<rect width="24" height="24" rx="12" fill="#2B2D28" fillOpacity="0.1" />',
      '<rect width="24" height="24" rx="12" fill="#2B2D28" fillOpacity="0.1" />',
    );
  }

  return out;
}

function migrateSvg(slug) {
  const from = path.join(systemSvgDir, `system-${slug}.svg`);
  const to = path.join(businessSvgDir, `business-${slug}.svg`);
  if (!fs.existsSync(from)) {
    throw new Error(`Missing ${from}`);
  }
  const svg = unifyNoiseFilter(fs.readFileSync(from, 'utf8'));
  fs.writeFileSync(to, svg);
  fs.unlinkSync(from);
  console.log(`SVG: system-${slug}.svg → business-${slug}.svg`);
}

function migrateComponent({ slug, paIcon, paBiz }) {
  const from = path.join(systemCompDir, `${paIcon}.tsx`);
  const to = path.join(businessCompDir, `${paBiz}.tsx`);
  if (!fs.existsSync(from)) {
    throw new Error(`Missing ${from}`);
  }
  const content = systemTsxToBusinessTsx(fs.readFileSync(from, 'utf8'), paIcon, paBiz);
  fs.writeFileSync(to, content);
  fs.unlinkSync(from);
  console.log(`TSX: ${paIcon}.tsx → ${paBiz}.tsx`);
}

function patchSystemLibrary() {
  const file = path.join(systemCompDir, 'pa-system-icon-library.tsx');
  let content = fs.readFileSync(file, 'utf8');
  for (const { paIcon, slug } of MIGRATIONS) {
    const importRe = new RegExp(`import \\{ ${paIcon} \\} from '\\./${paIcon}';\\n`, 'g');
    content = content.replace(importRe, '');
    const entryRe = new RegExp(
      `  \\{ id: '${paIcon}', label: '[^']*', Component: ${paIcon}, libraryAssetPath: 'system-${slug}\\.svg' \\},\\n`,
      'g',
    );
    content = content.replace(entryRe, '');
  }
  fs.writeFileSync(file, content);
}

function patchBusinessLibrary() {
  const file = path.join(businessCompDir, 'pa-business-icon-library.tsx');
  let content = fs.readFileSync(file, 'utf8');

  for (const { paBiz } of MIGRATIONS) {
    const importLine = `import { ${paBiz} } from './${paBiz}';`;
    if (!content.includes(importLine)) {
      content = content.replace(
        /(import type \{ IPaSystemIconProps \} from '\.\.\/system\/types';)/,
        `$1\n${importLine}`,
      );
    }
  }

  const importRe = /^import \{ PaBizIcon[^}]+\} from '\.\/PaBizIcon[^']+';$/gm;
  const imports = [...content.matchAll(importRe)].map((m) => m[0]);
  imports.sort((a, b) => a.localeCompare(b));
  const importBlock = imports.join('\n');
  content = content.replace(/import \{ PaBizIcon[\s\S]*?(?=export const PA_BUSINESS_ICON_LIBRARY_PREVIEW_SIZE)/, `${importBlock}\n\n`);

  const newEntries = MIGRATIONS.map(
    ({ paBiz, label, slug }) =>
      `  { id: '${paBiz}', label: '${label}', Component: ${paBiz}, libraryAssetPath: 'business-${slug}.svg' },`,
  );

  const arrayStart = content.indexOf('export const PA_BUSINESS_ICON_LIBRARY_ENTRIES');
  const openBracket = content.indexOf('[', arrayStart);
  const closeBracket = content.indexOf('];', openBracket);
  const before = content.slice(0, openBracket + 1);
  const after = content.slice(closeBracket);
  const existingBody = content.slice(openBracket + 1, closeBracket);
  const entryRe = /\{ id: 'PaBizIcon[^']+', label: '[^']*', Component: PaBizIcon[^,]+, libraryAssetPath: 'business-[^']+' \ },/g;
  const entries = [...existingBody.matchAll(entryRe)].map((m) => m[0]);
  for (const entry of newEntries) {
    if (!entries.includes(entry)) {
      entries.push(entry);
    }
  }
  entries.sort((a, b) => {
    const pathA = a.match(/libraryAssetPath: '([^']+)'/)[1];
    const pathB = b.match(/libraryAssetPath: '([^']+)'/)[1];
    return pathA.localeCompare(pathB);
  });
  content = `${before}\n${entries.join('\n')}\n${after}`;
  fs.writeFileSync(file, content);
}

function patchBusinessIndex() {
  const file = path.join(businessCompDir, 'index.ts');
  const lines = fs.readFileSync(file, 'utf8').trimEnd().split('\n');
  for (const { paBiz } of MIGRATIONS) {
    const line = `export { ${paBiz} } from './${paBiz}';`;
    if (!lines.includes(line)) {
      lines.push(line);
    }
  }
  lines.sort((a, b) => a.localeCompare(b));
  fs.writeFileSync(file, `${lines.join('\n')}\n`);
}

function patchSystemIndex() {
  const file = path.join(systemCompDir, 'index.ts');
  let content = fs.readFileSync(file, 'utf8');
  for (const { paIcon, paBiz } of MIGRATIONS) {
    const directRe = new RegExp(`export \\{ ${paIcon} \\} from '\\./${paIcon}';\\n`, 'g');
    const alias = `export { ${paBiz} as ${paIcon} } from '../business/${paBiz}';\n`;
    if (content.match(directRe)) {
      content = content.replace(directRe, alias);
    } else if (!content.includes(`as ${paIcon}`)) {
      content += alias;
    }
  }
  fs.writeFileSync(file, content);
}

function patchIconLibraryTiers() {
  const file = path.join(root, 'src/components/ui/pa-icons/icon-library-tiers.ts');
  let content = fs.readFileSync(file, 'utf8');
  if (!content.includes('stripNonVisibleSvgForClassification')) {
    content = content.replace(
      'function collectPaintColors(svg: string): Set<string> {',
      `function stripNonVisibleSvgForClassification(svg: string): string {
  return svg
    .replace(/<defs[\\s\\S]*?<\\/defs>/gi, '')
    .replace(/<mask[\\s\\S]*?<\\/mask>/gi, '');
}

function collectPaintColors(svg: string): Set<string> {`,
    );
    content = content.replace(
      '  const colors = collectPaintColors(s);',
      `  const colors = collectPaintColors(stripNonVisibleSvgForClassification(s));
  if (colors.has('#ffffff') && colors.has('#2b2d28') && colors.size >= 2) {
    return 'business';
  }`,
    );
  }
  fs.writeFileSync(file, content);
}

for (const item of MIGRATIONS) {
  migrateSvg(item.slug);
  migrateComponent(item);
}

patchSystemLibrary();
patchBusinessLibrary();
patchBusinessIndex();
patchSystemIndex();
patchIconLibraryTiers();

console.log('Done. Migrated', MIGRATIONS.length, 'icons to business.');

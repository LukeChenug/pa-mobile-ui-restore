export type PaIconLibraryTier = 'system' | 'business';

/** 自动规则与产品预期不一致时人工指定（路径相对 public/assets） */
const ICON_LIBRARY_TIER_OVERRIDES: Readonly<Record<string, PaIconLibraryTier>> = {
  'agent-center/casual-note.svg': 'business',
  'agent-center/email-compose.svg': 'business',
  'agent-center/meeting-record.svg': 'business',
  'agent-center/translate.svg': 'business',
  'focus/knowledge-icon.svg': 'business',
  'main/translation-agent-home/lang-chevron-12.svg': 'system',
  'main/translation-agent-home/lang-direction-arrow-24.svg': 'system',
  'main/translation-agent-home/lang-swap-16.svg': 'system',
  'main/translation-agent-home/mode-face-to-face-28.svg': 'business',
  'main/translation-agent-home/mode-simultaneous-28.svg': 'business',
  'main/translation-agent-home/title-icon-32.svg': 'business',
  'my/logo-netease.svg': 'business',
};

const GRAD_OR_PATTERN_RE = /<(linearGradient|radialGradient|meshGradient|pattern)\b/i;
const IMAGE_RE = /<image\b/i;
const URL_PAINT_RE = /(?:fill|stroke)\s*=\s*["']url\(/i;
const URL_PAINT_STYLE_RE = /(?:fill|stroke)\s*:\s*url\(/i;
/** Figma 导出的纹理/非平面效果，不视为「纯色」 */
const NON_FLAT_FILTER_RE = /<fe(Turbulence|DisplacementMap|ConvolveMatrix|Morphology|Tile)\b/i;

function normalizeColorToken(raw: string): string | null {
  let t = raw.trim();
  if (!t) {
    return null;
  }
  const lower = t.toLowerCase();
  if (lower === 'none' || lower === 'transparent') {
    return null;
  }
  if (lower === 'currentcolor') {
    return 'currentColor';
  }

  if (/^var\(/i.test(t) && t.endsWith(')')) {
    const inner = t.slice(4, -1);
    const comma = inner.indexOf(',');
    if (comma !== -1) {
      return normalizeColorToken(inner.slice(comma + 1).trim());
    }
  }

  if (lower === 'white') {
    return '#ffffff';
  }
  if (lower === 'black') {
    return '#000000';
  }

  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(t);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) {
      h = h
        .split('')
        .map((c) => c + c)
        .join('');
    }
    if (h.length === 8) {
      h = h.slice(0, 6);
    }
    return `#${h.toLowerCase()}`;
  }

  const rgb = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i.exec(t);
  if (rgb) {
    const r = Math.round(Number(rgb[1]));
    const g = Math.round(Number(rgb[2]));
    const b = Math.round(Number(rgb[3]));
    const toHex = (n: number) => n.toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  return null;
}

/** 白/黑/正文色/浅底等，用于允许多色但仍属通用 UI（如白底按钮 +深色叉） */
const NEUTRAL_HEX = new Set([
  '#ffffff',
  '#000000',
  '#2b2d28',
  '#f4f4f4',
  'currentcolor',
]);

function isNeutralForIconLibrary(c: string): boolean {
  return NEUTRAL_HEX.has(c.toLowerCase());
}

/** 纯色：至多一种「非中性」色相；或全是中性色组合（≤2 种） */
function isAcceptableSolidColorSet(colors: Set<string>): boolean {
  if (colors.size <= 1) {
    return true;
  }
  if (colors.size === 2) {
    const nonNeutral = [...colors].filter((c) => !isNeutralForIconLibrary(c));
    return nonNeutral.length <= 1;
  }
  return false;
}

function stripNonVisibleSvgForClassification(svg: string): string {
  return svg
    .replace(/<defs[\s\S]*?<\/defs>/gi, '')
    .replace(/<mask[\s\S]*?<\/mask>/gi, '');
}

function collectPaintColors(svg: string): Set<string> {
  const out = new Set<string>();

  const attrRe = /(?:\s|^)(?:fill|stroke)\s*=\s*["']([^"']*)["']/gi;
  let m: RegExpExecArray | null;
  while ((m = attrRe.exec(svg))) {
    const n = normalizeColorToken(m[1]);
    if (n) {
      out.add(n);
    }
  }

  const styleRe = /style\s*=\s*["']([^"']*)["']/gi;
  while ((m = styleRe.exec(svg))) {
    const inner = m[1];
    for (const prop of inner.split(';')) {
      const p = prop.trim();
      if (!p) {
        continue;
      }
      const kv = /^((?:fill|stroke))\s*:\s*(.+)$/i.exec(p);
      if (kv) {
        const n = normalizeColorToken(kv[2].trim());
        if (n) {
          out.add(n);
        }
      }
    }
  }

  return out;
}

/**
 * 根据 SVG 源码划分图标库大类（可先查 ICON_LIBRARY_TIER_OVERRIDES）。
 * - 系统：纯色线性（描边）与纯色面性（填充），无渐变/url 填充/位图/纹理滤镜，且色相规则通过。
 * - 业务：其余。
 */
export function classifySvgContentForIconLibrary(svgMarkup: string, relativePath?: string): PaIconLibraryTier {
  if (relativePath && ICON_LIBRARY_TIER_OVERRIDES[relativePath]) {
    return ICON_LIBRARY_TIER_OVERRIDES[relativePath];
  }

  const s = svgMarkup;
  if (
    GRAD_OR_PATTERN_RE.test(s) ||
    IMAGE_RE.test(s) ||
    URL_PAINT_RE.test(s) ||
    URL_PAINT_STYLE_RE.test(s) ||
    NON_FLAT_FILTER_RE.test(s)
  ) {
    return 'business';
  }

  const colors = collectPaintColors(stripNonVisibleSvgForClassification(s));
  if (colors.has('#ffffff') && colors.has('#2b2d28') && colors.size >= 2) {
    return 'business';
  }
  if (!isAcceptableSolidColorSet(colors)) {
    return 'business';
  }

  return 'system';
}

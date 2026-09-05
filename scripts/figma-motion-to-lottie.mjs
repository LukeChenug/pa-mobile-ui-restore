/**
 * Figma Motion → Lottie 试验管线
 *
 * 1. 用 Figma MCP 导出 SVG + get_motion_context
 * 2. 将几何与关键帧写入 scripts/figma-motion-specs/*.json
 * 3. 运行本脚本生成 public/assets/pa/motion/motion-*.json
 *
 * svg-image 层默认 @2x 栅格化为 PNG 再 embed，避免 feTurbulence 在动画中重采样游动。
 *
 * 用法：
 *   node scripts/figma-motion-to-lottie.mjs voice-message-gray
 *   node scripts/figma-motion-to-lottie.mjs --all
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';
import { applyNoiseFilter, loadIconrc } from './icon-intake-core.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.join(__dirname, '..');
const SPECS_DIR = path.join(__dirname, 'figma-motion-specs');
const OUT_DIR = path.join(PROJECT_ROOT, 'public/assets/pa/motion');
const DEFAULT_RASTER_SCALE = 2;

/** @typedef {{ x: number; y: number }} Pt */

/** @type {Pt} */
let cur = { x: 0, y: 0 };
/** @type {Pt | null} */
let startSub = null;

function cubic(p0, p1, p2, p3, segments = 14) {
  const out = [];
  for (let i = 0; i <= segments; i += 1) {
    const t = i / segments;
    const u = 1 - t;
    out.push({
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
    });
  }
  return out;
}

function dedupeClose(points) {
  const out = [];
  for (const p of points) {
    const last = out[out.length - 1];
    if (!last || last.x !== p.x || last.y !== p.y) out.push(p);
  }
  if (out.length > 2) {
    const first = out[0];
    const last = out[out.length - 1];
    if (first.x === last.x && first.y === last.y) out.pop();
  }
  return out;
}

function samplePathVertices(d) {
  const pts = [];
  const segments = d.replace(/,/g, ' ').trim().split(/(?=[MlHvCz])/i).filter(Boolean);

  for (const seg of segments) {
    const cmd = seg[0].toUpperCase();
    const tail = seg.slice(1).trim();
    const nums = [];
    const re = /-?\d*\.?\d+(?:e[-+]?\d+)?/gi;
    let m;
    while ((m = re.exec(tail))) nums.push(Number(m[0]));

    switch (cmd) {
      case 'M': {
        cur = { x: nums[0], y: nums[1] };
        startSub = { ...cur };
        pts.push({ ...cur });
        for (let i = 2; i < nums.length; i += 2) {
          cur = { x: nums[i], y: nums[i + 1] };
          pts.push({ ...cur });
        }
        break;
      }
      case 'L': {
        for (let i = 0; i < nums.length; i += 2) {
          cur = { x: nums[i], y: nums[i + 1] };
          pts.push({ ...cur });
        }
        break;
      }
      case 'H': {
        for (const x of nums) {
          cur = { x, y: cur.y };
          pts.push({ ...cur });
        }
        break;
      }
      case 'V': {
        for (const y of nums) {
          cur = { x: cur.x, y };
          pts.push({ ...cur });
        }
        break;
      }
      case 'C': {
        for (let i = 0; i < nums.length; i += 6) {
          const p0 = { ...cur };
          const p1 = { x: nums[i], y: nums[i + 1] };
          const p2 = { x: nums[i + 2], y: nums[i + 3] };
          const p3 = { x: nums[i + 4], y: nums[i + 5] };
          pts.push(...cubic(p0, p1, p2, p3).slice(1));
          cur = { ...p3 };
        }
        break;
      }
      case 'Z': {
        if (startSub && (startSub.x !== cur.x || startSub.y !== cur.y)) {
          pts.push({ ...startSub });
        }
        cur = { ...(startSub ?? cur) };
        break;
      }
      default:
        throw new Error(`Unsupported SVG command: ${cmd}`);
    }
  }
  return dedupeClose(pts);
}

function toShapePath(points, anchor) {
  const [ax, ay] = anchor;
  const v = points.map(({ x, y }) => [
    Math.round((x - ax) * 10000) / 10000,
    Math.round((y - ay) * 10000) / 10000,
  ]);
  return { c: true, v, i: v.map(() => [0, 0]), o: v.map(() => [0, 0]) };
}

function tf(time, durationFrames) {
  return Math.round(time * durationFrames);
}

/** reveal 模式中 hold/jump 时刻过近时，保证至少间隔 1 帧 */
function normalizeRevealTimes(times) {
  const out = [...times];
  for (let i = 1; i < out.length - 1; i += 1) {
    const prev = out[i - 1];
    const curr = out[i];
    const next = out[i + 1];
    if (curr !== prev && next !== curr && next - curr < 0.001) {
      out[i + 1] = curr + 1 / 60;
    }
  }
  return out;
}

function bezKF(times, values, durationFrames, mapValue) {
  return times.map((time, idx) => {
    const kf = { t: tf(time, durationFrames), s: mapValue(values[idx]) };
    if (idx < times.length - 1) {
      kf.i = { x: [0.667], y: [1] };
      kf.o = { x: [0.333], y: [0] };
    }
    return kf;
  });
}

/** hold → jump → ease-out（Figma reveal 模式） */
function revealKF(times, values, durationFrames, mapValue) {
  const normalizedTimes = normalizeRevealTimes(times);
  const frameTimes = normalizedTimes.map((time) => tf(time, durationFrames));
  for (let i = 1; i < frameTimes.length - 1; i += 1) {
    const prev = values[i - 1];
    const curr = values[i];
    const next = values[i + 1];
    if (next !== curr && curr === prev && frameTimes[i + 1] <= frameTimes[i]) {
      frameTimes[i + 1] = frameTimes[i] + 1;
    }
  }
  return normalizedTimes.map((time, idx) => {
    const kf = { t: frameTimes[idx], s: mapValue(values[idx]) };
    const prev = idx > 0 ? values[idx - 1] : values[idx];
    const next = idx < values.length - 1 ? values[idx + 1] : values[idx];
    if (next !== values[idx] && values[idx] === prev) {
      kf.h = 1;
    } else if (idx > 0 && values[idx] !== prev && next === values[idx]) {
      kf.o = { x: [0.333], y: [0] };
      kf.i = { x: [0.667], y: [1] };
    } else if (idx < values.length - 1) {
      kf.i = { x: [0.667], y: [1] };
      kf.o = { x: [0.333], y: [0] };
    }
    return kf;
  });
}

function buildKeyframeTrack(times, values, durationFrames, mapValue, reveal = false) {
  return reveal
    ? revealKF(times, values, durationFrames, mapValue)
    : bezKF(times, values, durationFrames, mapValue);
}

function round6(n) {
  return Math.round(n * 1e6) / 1e6;
}

function centerFromLayout(box) {
  return [round6(box.left + box.width / 2), round6(box.top + box.height / 2)];
}

/** figmaLayout 的 left/top 为左上角；Lottie position 取中心点 */
function applyFigmaLayoutToSpec(spec) {
  if (!spec.figmaLayout) return;
  const textOffsetX = spec.textOffsetX ?? 0;
  for (const layer of spec.layers) {
    const layout = spec.figmaLayout[layer.figmaNodeId];
    if (!layout) continue;
    layer.size = [layout.width, layout.height];
    const offsetX = layer.type === 'rect' ? textOffsetX : 0;
    const left = round6(layout.left + offsetX);
    const top = layout.top;
    layer.origin = [left, top];
    layer.anchor = centerFromLayout({ ...layout, left });
  }
}

function layerByName(spec) {
  return new Map(spec.layers.map((l) => [l.name, l]));
}

/** 父图层存在时，position 相对父 anchor（中心） */
function resolvePositionBase(layer, spec) {
  if (!layer.parentLayer) return layer.anchor;
  const parent = layerByName(spec).get(layer.parentLayer);
  if (!parent?.anchor) return layer.anchor;
  return [
    round6(layer.anchor[0] - parent.anchor[0]),
    round6(layer.anchor[1] - parent.anchor[1]),
  ];
}

function staticProp(value) {
  return { a: 0, k: value };
}

function animatedOpacity(track, durationFrames) {
  const { times, values, reveal } = track;
  return {
    a: 1,
    k: buildKeyframeTrack(times, values, durationFrames, (v) => [v * 100], reveal),
    ix: 11,
  };
}

/** translateY 为相对静态 y 的偏移：position.y = anchor.y + offset */
function animatedPosition(anchor, track, durationFrames) {
  const [ax, ay] = anchor;
  const { times, values, reveal } = track;
  return {
    a: 1,
    k: buildKeyframeTrack(
      times,
      values,
      durationFrames,
      (yOff) => [ax, ay + yOff, 0],
      reveal,
    ),
    ix: 2,
    l: 2,
  };
}

function animatedScale(times, values, durationFrames) {
  return {
    a: 1,
    k: bezKF(times, values, durationFrames, (s) => [s * 100, s * 100, 100]),
    ix: 6,
    l: 2,
  };
}

function animatedFillColor(times, rgbaValues, durationFrames) {
  return {
    a: 1,
    k: bezKF(times, rgbaValues, durationFrames, (v) => v),
    ix: 4,
  };
}

function makeShapeItem(layer, anchor, fill) {
  if (layer.type === 'path') {
    const pts = samplePathVertices(layer.d);
    return {
      ty: 'sh',
      nm: 'Path',
      ks: staticProp(toShapePath(pts, anchor)),
      ix: 1,
    };
  }
  if (layer.type === 'ellipse') {
    const [w, h] = layer.size;
    return {
      ty: 'el',
      nm: 'Ellipse',
      p: staticProp([0, 0]),
      s: staticProp([w, h]),
      d: 1,
      ix: 1,
    };
  }
  if (layer.type === 'rect') {
    const [w, h] = layer.size;
    return {
      ty: 'rc',
      nm: 'Rect',
      // Lottie rc.p 为矩形中心；layer position 已是 figmaLayout 中心点
      p: staticProp([0, 0]),
      s: staticProp([w, h]),
      r: staticProp(0),
      d: 1,
      ix: 1,
    };
  }
  throw new Error(`Unknown layer type: ${layer.type}`);
}

/** 去掉 Figma MCP 导出 SVG 中的预览底色与冗余 frame path，避免栅格化偏移 */
function cleanFigmaExportSvg(svg) {
  return svg
    .replace(/<rect[^>]*fill="#D5D5D5"[^>]*\/?>\s*/g, '')
    .replace(/<path d="M-[\d.]+[^"]*" fill="#F4F4F4"\/>/g, '')
    .replace(/<path d="M-[\d.]+[^"]*" fill="black" fill-opacity="0\.1"\/>/g, '')
    .replace(
      /width="83" height="29" viewBox="0 0 83 29"/g,
      'width="82.5" height="28.75" viewBox="0 0 82.5 28.75"',
    )
    .trim();
}

/** 对齐 .ai/icon-sync.md Step 5 unify-noise-filter */
function resolveNoiseCategory(spec) {
  if (!Array.isArray(spec.postProcess) || !spec.postProcess.includes('unify-noise-filter')) {
    return null;
  }
  if (spec.noiseFrequency) {
    return { noiseFrequency: spec.noiseFrequency };
  }
  const iconrc = loadIconrc(PROJECT_ROOT);
  const name = spec.noiseCategory || 'business';
  const category = iconrc.categories.find((c) => c.name === name);
  if (!category) {
    throw new Error(`noiseCategory "${name}" 未在 .iconrc.json 中找到`);
  }
  return category;
}

function prepareSvgAsset(svg, spec) {
  let prepared = svg;
  const noiseCategory = resolveNoiseCategory(spec);
  if (noiseCategory) {
    prepared = applyNoiseFilter(prepared, noiseCategory);
  }
  return cleanFigmaExportSvg(prepared);
}

function rasterizeSvgAsset(svg, rasterScale) {
  const resvg = new Resvg(svg, {
    background: 'rgba(0,0,0,0)',
    fitTo: { mode: 'zoom', value: rasterScale },
  });
  const pngBuffer = resvg.render().asPng();
  return `data:image/png;base64,${pngBuffer.toString('base64')}`;
}

function loadSvgAsset(specDir, assetFile) {
  const assetPath = path.join(specDir, assetFile);
  if (!fs.existsSync(assetPath)) {
    throw new Error(`SVG asset not found: ${assetPath}`);
  }
  return fs.readFileSync(assetPath, 'utf8');
}

function collectSvgAssets(spec, specDir) {
  const rasterScale = spec.rasterScale ?? DEFAULT_RASTER_SCALE;
  const noiseCategory = resolveNoiseCategory(spec);
  /** @type {Map<string, { id: string; w: number; h: number; p: string }>} */
  const assets = new Map();
  for (const layer of spec.layers) {
    if (layer.type !== 'svg-image') continue;
    if (assets.has(layer.assetId)) continue;
    const rawSvg = loadSvgAsset(specDir, layer.assetFile);
    const preparedSvg = prepareSvgAsset(rawSvg, spec);
    const [w, h] = layer.size;
    assets.set(layer.assetId, {
      id: layer.assetId,
      w,
      h,
      p: rasterizeSvgAsset(preparedSvg, rasterScale),
    });
    if (noiseCategory) {
      const assetPath = path.join(specDir, layer.assetFile);
      fs.writeFileSync(assetPath, `${preparedSvg}\n`, 'utf8');
    }
  }
  return { assets, rasterScale, noiseCategory };
}

function makeImageLayer(ind, layer, durationFrames, spec) {
  const [w, h] = layer.size;
  const positionBase = resolvePositionBase(layer, spec);
  const motion = layer.motion ?? {};
  const position = motion.y
    ? animatedPosition(positionBase, motion.y, durationFrames)
    : staticProp([positionBase[0], positionBase[1], 0]);
  const scale = motion.scale
    ? animatedScale(motion.scale.times, motion.scale.values, durationFrames)
    : staticProp([100, 100, 100]);
  const opacity = motion.opacity
    ? animatedOpacity(motion.opacity, durationFrames)
    : staticProp(100);

  return {
    ddd: 0,
    ind,
    ty: 2,
    nm: layer.name,
    refId: layer.assetId,
    sr: 1,
    ks: {
      o: opacity,
      r: staticProp(0),
      p: position,
      a: staticProp([w / 2, h / 2, 0]),
      s: scale,
    },
    ao: 0,
    ip: 0,
    op: durationFrames,
    st: 0,
    bm: 0,
  };
}

function makeLottieLayer(ind, spec, layer, fillColor, durationFrames) {
  const positionBase = resolvePositionBase(layer, spec);
  const motion = layer.motion ?? {};
  const position = motion.y
    ? animatedPosition(positionBase, motion.y, durationFrames)
    : staticProp([positionBase[0], positionBase[1], 0]);
  const scale = motion.scale
    ? animatedScale(motion.scale.times, motion.scale.values, durationFrames)
    : staticProp([100, 100, 100]);
  const opacity = motion.opacity
    ? animatedOpacity(motion.opacity, durationFrames)
    : staticProp(100);
  const shapeFill = motion.fillColor
    ? animatedFillColor(motion.fillColor.times, motion.fillColor.values, durationFrames)
    : staticProp(fillColor);

  return {
    ddd: 0,
    ind,
    ty: 4,
    nm: layer.name,
    sr: 1,
    ks: {
      o: opacity,
      r: staticProp(0),
      p: position,
      a: staticProp([0, 0, 0]),
      s: scale,
    },
    ao: 0,
    shapes: [
      {
        ty: 'gr',
        it: [
          makeShapeItem(layer, layer.anchor, fillColor),
          {
            ty: 'fl',
            c: shapeFill,
            o: staticProp(100),
            r: 1,
            bm: 0,
            nm: 'Fill',
          },
          {
            ty: 'tr',
            p: staticProp([0, 0]),
            a: staticProp([0, 0]),
            s: staticProp([100, 100]),
            r: staticProp(0),
            o: staticProp(100),
            sk: staticProp(0),
            sa: staticProp(0),
            nm: 'Transform',
          },
        ],
        nm: 'Group',
        np: 3,
        cix: 2,
        bm: 0,
        ix: 1,
      },
    ],
    ip: 0,
    op: durationFrames,
    st: 0,
    bm: 0,
  };
}

function convertSpec(spec, specDir) {
  applyFigmaLayoutToSpec(spec);
  const durationFrames = Math.round((spec.durationMs / 1000) * spec.fr);
  const { assets: svgAssets, rasterScale, noiseCategory } = collectSvgAssets(spec, specDir);
  const layersSpec = [...spec.layers].reverse();
  const layers = layersSpec.map((layer, idx) => {
    const ind = idx + 1;
    if (layer.type === 'svg-image') {
      return { ...makeImageLayer(ind, layer, durationFrames, spec), _specLayer: layer };
    }
    const fillKey = layer.fill;
    const fillColor = spec.fills[fillKey] ?? spec.fills.dark;
    return { ...makeLottieLayer(ind, spec, layer, fillColor, durationFrames), _specLayer: layer };
  });

  const nameToInd = new Map(layers.map((l) => [l.nm, l.ind]));
  for (const l of layers) {
    const parentName = l._specLayer.parentLayer;
    if (parentName) {
      const parentInd = nameToInd.get(parentName);
      if (parentInd) l.parent = parentInd;
    }
    delete l._specLayer;
  }

  return {
    v: '5.12.1',
    fr: spec.fr,
    ip: 0,
    op: durationFrames,
    w: spec.canvas,
    h: spec.canvas,
    nm: spec.label,
    ddd: 0,
    assets: [...svgAssets.values()].map(({ id, w, h, p }) => ({
      id,
      w,
      h,
      u: '',
      p,
      e: 1,
    })),
    layers,
    markers: [],
    meta: {
      source: 'figma-motion-to-lottie',
      figma: spec.figma,
      rasterScale,
      assetFormat: svgAssets.size ? 'png' : undefined,
      postProcess: spec.postProcess,
      noiseCategory: spec.noiseCategory,
      noiseFrequency: noiseCategory?.noiseFrequency ?? spec.noiseFrequency,
      generatedAt: new Date().toISOString(),
    },
  };
}

function listSpecs() {
  return fs
    .readdirSync(SPECS_DIR)
    .filter((f) => f.endsWith('.json') && !f.endsWith('.figma-motion.json'))
    .map((f) => f.replace(/\.json$/, ''));
}

function main() {
  const args = process.argv.slice(2);
  const targets = args.includes('--all')
    ? listSpecs()
    : args.length
      ? args
      : ['voice-message-gray'];

  for (const name of targets) {
    const specPath = path.join(SPECS_DIR, `${name}.json`);
    if (!fs.existsSync(specPath)) {
      console.error(`Spec not found: ${specPath}`);
      process.exitCode = 1;
      continue;
    }
    const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));
    const lottie = convertSpec(spec, SPECS_DIR);
    const outName = `${spec.id}.json`;
    const outPath = path.join(OUT_DIR, outName);
    fs.mkdirSync(OUT_DIR, { recursive: true });
    fs.writeFileSync(outPath, `${JSON.stringify(lottie)}\n`, 'utf8');
    console.log(
      `Wrote ${outPath} (${lottie.layers.length} layers, ${lottie.assets.length} png@${lottie.meta.rasterScale ?? DEFAULT_RASTER_SCALE}x assets, ${lottie.op}f @ ${lottie.fr}fps)`,
    );
  }
}

main();

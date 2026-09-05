/**
 * 由 volume-high 的三段路径生成 Lottie（24x24）。
 * 动效策略：内圈先出现、外圈后出现；外圈先消失、内圈后消失，更有呼吸感。
 *
 * 运行：node scripts/generate-volume-motion-lottie.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SPEAKER_PATH = `M5.50202 8.33366L8.33301 6.01738V13.9832L5.50202 11.667H2.49967V8.33366H5.50202ZM1.66634 13.3337H4.90708L9.31917 16.9435C9.39359 17.0044 9.48684 17.0377 9.58301 17.0377C9.81309 17.0377 9.99967 16.8512 9.99967 16.621V3.37957C9.99967 3.28339 9.96642 3.19016 9.90551 3.11572C9.75976 2.93762 9.49726 2.91137 9.31917 3.05709L4.90708 6.66697H1.66634C1.20611 6.66697 0.833008 7.04006 0.833008 7.5003V12.5003C0.833008 12.9606 1.20611 13.3337 1.66634 13.3337Z`;
const OUTER_PATH = `M19.1663 10.0002C19.1663 12.7436 17.9613 15.2055 16.0515 16.8854L14.8701 15.7039C16.4795 14.3283 17.4997 12.2834 17.4997 10.0002C17.4997 7.71704 16.4795 5.67215 14.8701 4.29655L16.0515 3.11507C17.9613 4.79498 19.1663 7.25687 19.1663 10.0002Z`;
const INNER_PATH = `M14.9997 10.0002C14.9997 8.40716 14.2547 6.98814 13.0941 6.07252L11.9032 7.26344C12.7674 7.8657 13.333 8.86691 13.333 10.0002C13.333 11.1336 12.7674 12.1347 11.9032 12.737L13.0941 13.9279C14.2547 13.0123 14.9997 11.5932 14.9997 10.0002Z`;

const FILL = [153 / 255, 123 / 255, 27 / 255, 1];
const DESIGN_SIZE = 20;
const CANVAS = 24;
const SCALE = CANVAS / DESIGN_SIZE;
const DURATION_FRAMES = 72;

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
          const chunk = cubic(p0, p1, p2, p3).slice(1);
          pts.push(...chunk);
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
        throw new Error(`Unsupported command: ${cmd}`);
    }
  }
  return dedupeClose(pts);
}

function toShapePath(points) {
  const v = points.map(({ x, y }) => [Math.round(x * 10000) / 10000, Math.round(y * 10000) / 10000]);
  return { c: true, v, i: v.map(() => [0, 0]), o: v.map(() => [0, 0]) };
}

function scalePts(points) {
  return points.map((p) => ({ x: p.x * SCALE, y: p.y * SCALE }));
}

function centerAll(layersPts) {
  let minX = Infinity;
  let maxX = -Infinity;
  for (const pts of layersPts) {
    for (const p of pts) {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
    }
  }
  const shift = CANVAS / 2 - (minX + maxX) / 2;
  return layersPts.map((pts) => pts.map((p) => ({ x: p.x + shift, y: p.y })));
}

/**
 * 生成标准 Lottie 关键帧（含 e/i/o），避免只有 s 时被播放器按静态帧处理。
 * @param {Array<{t:number,s:number[]}>} points
 */
function linearKeyframes(points) {
  return points.map((point, idx) => {
    const next = points[idx + 1];
    if (!next) {
      return { t: point.t, s: point.s };
    }
    return {
      t: point.t,
      s: point.s,
      e: next.s,
      i: { x: [0.833], y: [0.833] },
      o: { x: [0.167], y: [0.167] },
    };
  });
}

function makeLayer(ind, nm, points, transform = {}) {
  const position = transform.p ?? { a: 0, k: [0, 0, 0], ix: 2, l: 2 };
  const opacity = transform.o ?? { a: 0, k: 100, ix: 11 };
  return {
    ddd: 0,
    ind,
    ty: 4,
    nm,
    sr: 1,
    ks: {
      o: opacity,
      r: { a: 0, k: 0, ix: 10 },
      p: position,
      a: { a: 0, k: [0, 0, 0], ix: 1, l: 2 },
      s: { a: 0, k: [100, 100, 100], ix: 6, l: 2 },
    },
    ao: 0,
    shapes: [
      {
        ty: 'gr',
        it: [
          { ind: 0, ty: 'sh', ix: 1, ks: { a: 0, k: toShapePath(points), ix: 2 }, nm: 'Path 1', hd: false },
          { ty: 'fl', c: { a: 0, k: FILL, ix: 4 }, o: { a: 0, k: 100, ix: 5 }, r: 1, bm: 0, nm: 'Fill 1', hd: false },
          {
            ty: 'tr',
            p: { a: 0, k: [0, 0], ix: 2 },
            a: { a: 0, k: [0, 0], ix: 1 },
            s: { a: 0, k: [100, 100], ix: 3 },
            r: { a: 0, k: 0, ix: 6 },
            o: { a: 0, k: 100, ix: 7 },
            sk: { a: 0, k: 0, ix: 4 },
            sa: { a: 0, k: 0, ix: 5 },
            nm: 'Transform',
          },
        ],
        nm: 'Group',
        np: 3,
        cix: 2,
        bm: 0,
        ix: 1,
        hd: false,
      },
    ],
    ip: 0,
    op: DURATION_FRAMES,
    st: 0,
    bm: 0,
  };
}

function outerWaveOpacity() {
  return {
    a: 1,
    k: linearKeyframes([
      { t: 0, s: [0] },
      { t: 18, s: [0] },
      { t: 40, s: [82] },
      { t: 52, s: [82] },
      { t: 70, s: [0] },
      { t: DURATION_FRAMES, s: [0] },
    ]),
    ix: 11,
  };
}

function innerWaveOpacity() {
  return {
    a: 1,
    k: linearKeyframes([
      { t: 0, s: [0] },
      { t: 16, s: [92] },
      { t: 44, s: [92] },
      { t: 72, s: [0] },
      { t: DURATION_FRAMES, s: [0] },
    ]),
    ix: 11,
  };
}

function main() {
  const [speaker, outer, inner] = centerAll([
    scalePts(samplePathVertices(SPEAKER_PATH)),
    scalePts(samplePathVertices(OUTER_PATH)),
    scalePts(samplePathVertices(INNER_PATH)),
  ]);

  const lottie = {
    v: '5.7.4',
    fr: 60,
    ip: 0,
    op: DURATION_FRAMES,
    w: CANVAS,
    h: CANVAS,
    nm: 'icon-volume-wave-motion',
    ddd: 0,
    assets: [],
    layers: [
      makeLayer(1, 'Speaker', speaker),
      makeLayer(2, 'Wave outer', outer, { o: outerWaveOpacity() }),
      makeLayer(3, 'Wave inner', inner, { o: innerWaveOpacity() }),
    ],
    markers: [],
  };

  const outPath = path.join(__dirname, '../public/assets/pa/motion/motion-volume-wave.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${JSON.stringify(lottie)}\n`, 'utf8');
  console.log('Wrote', outPath);
}

main();

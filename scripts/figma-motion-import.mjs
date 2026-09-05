/**
 * 将 Figma 导出的 motion JSON（Dev Mode / 插件）合并进 figma-motion-specs/*.json
 *
 * 用法：
 *   node scripts/figma-motion-import.mjs voice-message-gray
 *   node scripts/figma-motion-import.mjs voice-message-gray path/to/export.json
 *
 * 然后：node scripts/figma-motion-to-lottie.mjs voice-message-gray
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPECS_DIR = path.join(__dirname, 'figma-motion-specs');

/** node 后缀 → spec layer name */
const DEFAULT_NODE_MAP = {
  '1539:1994': 'Top bubble',
  '1539:1995': 'Bottom bubble',
  '1539:1996': 'Typing dot 1',
  '1539:1997': 'Typing dot 2',
  '1539:1998': 'Typing dot 3',
  '1539:1999': 'Text line 1',
  '1539:2000': 'Text line 2',
  '1539:2001': 'Text line 3',
  '1539:2002': 'Mic',
};

function nodeSuffix(nodeId) {
  const part = nodeId.split(';').pop();
  return part ?? nodeId;
}

function round6(n) {
  return Math.round(n * 1e6) / 1e6;
}

function readField(fields, prefix) {
  return fields.find((f) => f.field.startsWith(prefix));
}

function buildTrack(keyframes, durationMs, mapValue) {
  const times = keyframes.map((kf) => round6(kf.timeMs / durationMs));
  const values = keyframes.map((kf) => mapValue(kf.value));
  return { times, values };
}

function buildRelativeYTrack(keyframes, durationMs) {
  const base = keyframes[0].value;
  return buildTrack(keyframes, durationMs, (v) => round6(v - base));
}

function buildScaleTrack(keyframes, durationMs) {
  return buildTrack(keyframes, durationMs, (v) => round6(v));
}

function buildFillColorTrack(keyframes, durationMs) {
  return buildTrack(keyframes, durationMs, (c) => [
    round6(c.r),
    round6(c.g),
    round6(c.b),
    round6(c.a ?? 1),
  ]);
}

function resolveAnchor(layer, tx, ty) {
  if (layer.type === 'svg-image') {
    const [w, h] = layer.size;
    if (tx <= w) {
      return [round6(tx + w / 2), round6(ty + h / 2)];
    }
    return [round6(tx), round6(ty)];
  }
  if (layer.type === 'rect' || layer.type === 'ellipse') {
    const [w, h] = layer.size;
    return [round6(tx + w / 2), round6(ty + h / 2)];
  }
  return [round6(tx), round6(ty)];
}

function centerFromLayout(box) {
  return [round6(box.left + box.width / 2), round6(box.top + box.height / 2)];
}

function applyFigmaLayout(layer, layout) {
  layer.size = [layout.width, layout.height];
  layer.anchor = centerFromLayout(layout);
}

function extractMotionForLayer(layer, nodeEntry, spec) {
  const { fields, timelineDurationMs: durationMs } = nodeEntry;
  const motion = {};
  const suffix = nodeSuffix(nodeEntry.node);
  const layout = spec.figmaLayout?.[suffix];

  if (layout) {
    applyFigmaLayout(layer, layout);
  }

  const txField = readField(fields, 'motionTranslationX');
  const tyField = readField(fields, 'motionTranslationY');
  const sxField = readField(fields, 'motionScaleX');
  const colorField = readField(fields, 'fill[0].color');

  if (txField && tyField) {
    if (!layout) {
      const tx = txField.keyframes[0].value;
      const ty = tyField.keyframes[0].value;
      layer.anchor = resolveAnchor(layer, tx, ty);
    }
    if (tyField.keyframes.length > 1) {
      motion.y = buildRelativeYTrack(tyField.keyframes, durationMs);
    }
  }

  if (sxField) {
    motion.scale = buildScaleTrack(sxField.keyframes, durationMs);
  }

  if (colorField) {
    motion.fillColor = buildFillColorTrack(colorField.keyframes, durationMs);
    delete motion.opacity;
  }

  if (Object.keys(motion).length) {
    layer.motion = motion;
  }

  layer.figmaNodeId = suffix;
}

function mergeMotionExport(spec, motionExport, nodeMap) {
  const map = { ...DEFAULT_NODE_MAP, ...nodeMap };
  const byName = new Map(spec.layers.map((l) => [l.name, l]));

  for (const nodeEntry of motionExport.nodes) {
    const suffix = nodeSuffix(nodeEntry.node);
    const layerName = map[suffix];
    if (!layerName) {
      console.warn(`跳过未映射节点: ${nodeEntry.node}`);
      continue;
    }
    const layer = byName.get(layerName);
    if (!layer) {
      console.warn(`spec 中找不到图层: ${layerName}`);
      continue;
    }
    extractMotionForLayer(layer, nodeEntry, spec);
    console.log(`  ✓ ${layerName} ← ${suffix}`);
  }

  if (motionExport.playbackStyle) {
    spec.playbackStyle = motionExport.playbackStyle;
  }
  if (motionExport.nodes[0]?.timelineDurationMs) {
    spec.durationMs = motionExport.nodes[0].timelineDurationMs;
  }
  spec.figmaMotionExportVersion = motionExport.version ?? 1;
  spec.figmaMotionImportedAt = new Date().toISOString();

  return spec;
}

function main() {
  const args = process.argv.slice(2);
  const specName = args[0] ?? 'voice-message-gray';
  const motionPath =
    args[1] ?? path.join(SPECS_DIR, `${specName}.figma-motion.json`);
  const specPath = path.join(SPECS_DIR, `${specName}.json`);

  if (!fs.existsSync(motionPath)) {
    console.error(`Motion JSON 不存在: ${motionPath}`);
    process.exit(1);
  }
  if (!fs.existsSync(specPath)) {
    console.error(`Spec 不存在: ${specPath}`);
    process.exit(1);
  }

  const motionExport = JSON.parse(fs.readFileSync(motionPath, 'utf8'));
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'));

  console.log(`合并 ${motionPath} → ${specPath}`);
  mergeMotionExport(spec, motionExport, spec.figmaNodeMap ?? {});

  fs.writeFileSync(specPath, `${JSON.stringify(spec, null, 2)}\n`, 'utf8');
  console.log('Spec 已更新。请运行: node scripts/figma-motion-to-lottie.mjs', specName);
}

main();

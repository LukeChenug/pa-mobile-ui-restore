#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { applyNoiseFilter } from '../scripts/icon-intake-core.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const outDir = path.join(projectRoot, 'public/assets/pa/icon/business');
const b64File = path.join(__dirname, 'focus-icons-b64.json');

const category = { noiseFrequency: '4 4', postProcess: ['unify-noise-filter'] };

if (!fs.existsSync(b64File)) {
  console.error('Missing', b64File);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(b64File, 'utf8'));
for (const [slug, b64] of Object.entries(data)) {
  const fileName = `business-${slug}.svg`;
  let content = Buffer.from(b64, 'base64').toString('utf8');
  content = applyNoiseFilter(content, category);
  const outPath = path.join(outDir, fileName);
  fs.writeFileSync(outPath, content, 'utf8');
  console.log('wrote', fileName, content.length, 'bytes');
}

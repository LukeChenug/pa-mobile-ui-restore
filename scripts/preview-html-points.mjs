#!/usr/bin/env node
/**
 * 点数相关 HTML 原型本地预览（非工作台）
 * 必须在项目根目录启动静态服务，否则 /src/pages/points/ 路径无法访问。
 */
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.env.PREVIEW_HTML_PORT || 8910);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const pages = [
  { name: '点数账户', file: 'p01-点数账户.html' },
  { name: '点数消耗规则', file: 'p02-点数消耗规则.html' },
];

console.log('\n点数 HTML 原型预览（非工作台）\n');
console.log(`静态服务根目录: ${root}`);
console.log(`端口: ${PORT}\n`);
for (const { name, file } of pages) {
  const url = `http://127.0.0.1:${PORT}/src/pages/points/${encodeURIComponent(file)}`;
  console.log(`  ${name}`);
  console.log(`  ${url}\n`);
}
console.log('提示: 请勿用 file:// 直接打开 HTML；请使用上方 http 地址。');
console.log('按 Ctrl+C 停止服务。\n');

const child = spawn('python3', ['-m', 'http.server', String(PORT)], {
  cwd: root,
  stdio: 'inherit',
});

child.on('error', (err) => {
  console.error('\n启动失败:', err.message);
  console.error('请确认已安装 python3，或设置 PREVIEW_HTML_PORT 换一个未被占用的端口。\n');
  process.exit(1);
});

child.on('exit', (code, signal) => {
  if (signal) process.exit(1);
  process.exit(code ?? 0);
});

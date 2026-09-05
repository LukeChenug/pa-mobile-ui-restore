// node ./bin/env.js local

const fs = require('fs');
const path = require('path');

// 解析命令行参数
const args = process.argv.slice(2);
let sourceName = 'prod'; // 默认目标文件

if (args.length > 0) {
  sourceName = args[0];
}

const source = `./src/config/env/${sourceName}.env.ts`;
const destination = './src/config/env/index.ts';

// 检查源文件是否存在
if (!fs.existsSync(source)) {
  console.error(`❌ 源文件不存在: ${path.resolve(source)}`);
  process.exit(1);
}

// 执行复制（覆盖）
fs.copyFileSync(source, destination);

console.log(`✅ 已将 ${source} 复制并覆盖到 ${destination}`);

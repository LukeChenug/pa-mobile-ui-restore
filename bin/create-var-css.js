#!/usr/bin/env node
// node ./bin/create-var-css.js .\src\components\design\theme-token.light.ts

const fs = require('fs');
const path = require('path');

function main() {
  const args = process.argv.slice(2);

  if (args.length !== 1) {
    console.error('Usage: node ./bin/create-var-css.js <path-to-theme-file>');
    process.exit(1);
  }

  const inputFile = args[0];

  if (!fs.existsSync(inputFile)) {
    console.error(`Error: File ${inputFile} does not exist`);
    process.exit(1);
  }

  try {
    // 读取输入文件
    const content = fs.readFileSync(inputFile, 'utf8');

    // 解析主题名称（dark 或 light）
    const fileName = path.basename(inputFile, '.ts');
    const themeName = fileName.replace('theme-token.', '');

    // 解析TypeScript对象
    const themeData = parseThemeData(content);

    // 生成Less内容
    const lessContent = generateLessContent(themeName, themeData);

    // 输出文件路径
    const outputFile = path.join(path.dirname(inputFile), `theme-token.${themeName}.less`);

    // 写入文件
    fs.writeFileSync(outputFile, lessContent, 'utf8');

    console.log(`Successfully generated: ${outputFile}`);
  } catch (error) {
    console.error(`Error processing file: ${error.message}`);
    process.exit(1);
  }
}

function parseThemeData(content) {
  // 动态执行JavaScript代码来获取对象
  try {
    // 移除注释
    let cleanContent = content
      .replace(/\/\*[\s\S]*?\*\//g, '') // 移除块注释
      .replace(/\/\/.*$/gm, ''); // 移除行注释

    // 提取对象定义
    const objectMatch = cleanContent.match(/const\s+(\w+)\s*=\s*({[\s\S]*?});?\s*export\s+default\s+\1/);
    if (!objectMatch) {
      throw new Error('Could not find theme object definition');
    }

    const objectContent = objectMatch[2];

    // 创建一个安全的执行环境
    const evalCode = `(${objectContent})`;

    // 使用Function构造函数而不是eval，更安全
    const result = new Function(`return ${evalCode}`)();

    return result;
  } catch (error) {
    throw new Error(`Failed to parse theme data: ${error.message}`);
  }
}

function generateLessContent(themeName, themeData) {
  const cssVars = [];
  const cssClasses = [];

  Object.entries(themeData).forEach(([key, value]) => {
    if (typeof value === 'object' && value !== null) {
      // 处理字体样式对象
      const className = `.${key}`;
      const styles = Object.entries(value)
        .map(([prop, val]) => `  ${camelToKebab(prop)}: ${formatCSSValue(prop, val)};`)
        .join('\n');

      cssClasses.push(`${className} {\n${styles}\n}`);
    } else {
      // 处理基础变量
      const varName = `--${camelToKebab(key)}`;
      cssVars.push(`  ${varName}: ${formatValue(value)};`);
    }
  });

  return `
[data-theme='${themeName}'] {
  ${cssVars.join('\n')}

  ${cssClasses.join('\n\n')}
}`;
}

function camelToKebab(str) {
  // 处理连续大写字母的情况，如 sizeComphWM -> size-comph-w-m
  return (
    str
      // 先处理连续大写字母：ABC -> A-B-C
      .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
      // 然后处理普通的驼峰：aB -> a-B
      .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
      .toLowerCase()
  );
}

function formatValue(value) {
  if (typeof value === 'number') {
    return `${value}px`;
  }

  if (typeof value === 'string') {
    // 如果已经包含单位或是特殊CSS值，直接返回
    if (
      value.includes('px') ||
      value.includes('gradient') ||
      value.includes('backdrop-filter') ||
      value.includes('rgba') ||
      value.includes('blur') ||
      value.startsWith('#') ||
      value.includes('%') ||
      value.includes('deg')
    ) {
      return value;
    }
    return value;
  }

  return String(value);
}

function formatCSSValue(property, value) {
  if (typeof value === 'number') {
    // font-weight 和 line-height 保持数字格式
    if (property === 'fontWeight' || property === 'lineHeight') {
      return value;
    }
    // 其他数字属性添加 px 单位
    return `${value}px`;
  }

  if (typeof value === 'string') {
    // 如果已经包含单位或是特殊CSS值，直接返回
    if (
      value.includes('px') ||
      value.includes('gradient') ||
      value.includes('backdrop-filter') ||
      value.includes('rgba') ||
      value.includes('blur') ||
      value.startsWith('#') ||
      value.includes('%') ||
      value.includes('deg')
    ) {
      return value;
    }
    return value;
  }

  return String(value);
}

if (require.main === module) {
  main();
}

// node ./bin/create-component.js ./src/components MovieSummarySplitCard
const fs = require('fs');
const path = require('path');

// 获取命令行参数
const args = process.argv.slice(2);

if (args.length < 2) {
  console.log('❌ 请提供目标目录和组件名称作为参数');
  console.log('使用方法: node create-component.js <targetDirectory> <ComponentName>');
  console.log('示例: node create-component.js ./src/components PodcastInterviewCard');
  console.log('示例: node create-component.js ../my-project/components UserProfile');
  process.exit(1);
}

const targetDirectory = args[0];
const componentName = args[1];

// 计算完整的组件路径
const componentPath = path.join(targetDirectory, componentName);

function toLowerCamelCase(str) {
  // 将第一个单词的首字母小写，其余单词首字母大写
  return str.replace(/(\b[A-Z])/g, (match) => {
    return match.toLowerCase();
  });
}

// 生成文件配置
const files = [
  {
    name: 'mock.ts',
    content: '', // 空文件
  },
  {
    name: 'index.tsx',
    content: `import React from 'react';
  import s from './index.module.less';
  
  interface I${componentName}Props {

  }
  
  const ${componentName}: React.FC<I${componentName}Props> = ({}) => {
    return (
      <div className={s.${toLowerCamelCase(componentName)}}>
        componentName: ${componentName}
      </div>
    );
  };
  
  export default ${componentName};`,
  },
  {
    name: 'index.module.less',
    content: `.${toLowerCamelCase(componentName)} {
}`,
  },
];

function createComponentStructure() {
  try {
    // 确保目标目录存在，如果不存在则创建
    if (!fs.existsSync(targetDirectory)) {
      fs.mkdirSync(targetDirectory, { recursive: true });
      console.log(`✅ 目标目录 '${targetDirectory}' 创建成功`);
    }

    // 创建组件文件夹
    if (!fs.existsSync(componentPath)) {
      fs.mkdirSync(componentPath, { recursive: true });
      console.log(`✅ 组件文件夹 '${componentPath}' 创建成功`);
    } else {
      console.log(`⚠️  组件文件夹 '${componentPath}' 已存在`);
    }

    // 创建文件
    files.forEach((file) => {
      const filePath = path.join(componentPath, file.name);

      if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, file.content, 'utf8');
        console.log(`✅ 文件 '${file.name}' 创建成功`);
      } else {
        console.log(`⚠️  文件 '${file.name}' 已存在，跳过创建`);
      }
    });

    console.log('\n🎉 组件结构创建完成！');
    console.log(`📁 ${componentPath}/`);
    files.forEach((file) => {
      console.log(`   📄 ${file.name}`);
    });
  } catch (error) {
    console.error('❌ 创建过程中发生错误:', error.message);
    console.error('请检查目标目录路径是否正确，以及是否有写入权限');
  }
}

// 执行创建
createComponentStructure();

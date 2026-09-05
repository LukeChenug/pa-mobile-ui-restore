const translation = {
  pageTitle: 'AI Loading 动画',
  aiLoadingText: 'AI建议生成中',
  docTitle: '实现方式总结',
  sections: {
    coreComponent: {
      title: '核心组件',
      description: 'AILoadingIcon 组件 (src/components/feature/AILoadingIcon/)',
      items: [
        '使用 motion/react 实现动画',
        '金色球体浮动 + 彗星环绕轨道',
        '3D 深度效果（z-index 层级控制）',
      ],
    },
    keyDependencies: {
      title: '关键依赖',
      items: ['motion 或 framer-motion（动画库）', 'React 18+', 'TypeScript'],
    },
    coreFiles: {
      title: '核心文件',
      code: `src/components/feature/AILoadingIcon/
|-- index.tsx          # 主组件（236行）
|-- index.module.less  # 样式（101行）
|-- svgPaths.ts        # SVG路径数据（4行）`,
    },
    migrationSteps: {
      title: '迁移步骤',
      items: [
        '复制组件文件到目标项目',
        '安装依赖：npm install motion 或 npm install framer-motion',
        '调整导入路径（如需要）',
        '适配样式（字体 Token、CSS Modules）',
        '测试动画效果',
      ],
    },
    usageExample: {
      title: '使用示例',
      code: `import AILoadingIcon from '@/components/feature/AILoadingIcon';

<AILoadingIcon size={32} />
<p className="loading-text">AI建议生成中</p>`,
    },
    keyParameters: {
      title: '关键参数',
      items: [
        '图标尺寸：size={32}（可调整）',
        '轨道：椭圆（长轴14，短轴6，角度45°）',
        '动画：金色球浮动3秒，彗星环绕2秒，文字脉冲1.5秒',
      ],
    },
  },
  note: '完整文档已保存到：AI_Loading_Component_迁移指南.md',
};

export default translation;

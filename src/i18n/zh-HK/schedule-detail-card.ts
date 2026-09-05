const translation = {
  pageTitle: 'AI Loading 動畫',
  aiLoadingText: 'AI建議生成中',
  docTitle: '實現方式總結',
  sections: {
    coreComponent: {
      title: '核心組件',
      description: 'AILoadingIcon 組件 (src/components/feature/AILoadingIcon/)',
      items: [
        '使用 motion/react 實現動畫',
        '金色球體浮動 + 彗星環繞軌道',
        '3D 深度效果（z-index 層級控制）',
      ],
    },
    keyDependencies: {
      title: '關鍵依賴',
      items: ['motion 或 framer-motion（動畫庫）', 'React 18+', 'TypeScript'],
    },
    coreFiles: {
      title: '核心文件',
      code: `src/components/feature/AILoadingIcon/
|-- index.tsx          # 主組件（236行）
|-- index.module.less  # 樣式（101行）
|-- svgPaths.ts        # SVG 路徑數據（4行）`,
    },
    migrationSteps: {
      title: '遷移步驟',
      items: [
        '複製組件文件到目標項目',
        '安裝依賴：npm install motion 或 npm install framer-motion',
        '調整導入路徑（如需要）',
        '適配樣式（字體 Token、CSS Modules）',
        '測試動畫效果',
      ],
    },
    usageExample: {
      title: '使用示例',
      code: `import AILoadingIcon from '@/components/feature/AILoadingIcon';

<AILoadingIcon size={32} />
<p className="loading-text">AI建議生成中</p>`,
    },
    keyParameters: {
      title: '關鍵參數',
      items: [
        '圖標尺寸：size={32}（可調整）',
        '軌道：橢圓（長軸14，短軸6，角度45°）',
        '動畫：金色球浮動3秒，彗星環繞2秒，文字脈衝1.5秒',
      ],
    },
  },
  note: '完整文檔已保存到：AI_Loading_Component_遷移指南.md',
};

export default translation;

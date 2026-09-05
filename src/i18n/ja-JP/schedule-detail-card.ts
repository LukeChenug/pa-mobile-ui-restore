const translation = {
  pageTitle: 'AI Loading アニメーション',
  aiLoadingText: 'AI提案を生成中',
  docTitle: '実装概要',
  sections: {
    coreComponent: {
      title: 'コアコンポーネント',
      description: 'AILoadingIcon コンポーネント (src/components/feature/AILoadingIcon/)',
      items: [
        'motion/react を使ったアニメーション実装',
        '金色の球体が浮遊し、彗星が軌道を回る表現',
        'z-index レイヤーによる 3D 奥行き表現',
      ],
    },
    keyDependencies: {
      title: '主要依存関係',
      items: ['motion または framer-motion（アニメーションライブラリ）', 'React 18+', 'TypeScript'],
    },
    coreFiles: {
      title: '主要ファイル',
      code: `src/components/feature/AILoadingIcon/
|-- index.tsx          # メインコンポーネント（236行）
|-- index.module.less  # スタイル（101行）
|-- svgPaths.ts        # SVG パスデータ（4行）`,
    },
    migrationSteps: {
      title: '移行手順',
      items: [
        'コンポーネントファイルを対象プロジェクトへコピーする',
        '依存関係をインストールする: npm install motion または npm install framer-motion',
        '必要に応じて import パスを調整する',
        'フォントトークンや CSS Modules などのスタイルを調整する',
        'アニメーション表示を確認する',
      ],
    },
    usageExample: {
      title: '使用例',
      code: `import AILoadingIcon from '@/components/feature/AILoadingIcon';

<AILoadingIcon size={32} />
<p className="loading-text">AI提案を生成中</p>`,
    },
    keyParameters: {
      title: '主要パラメータ',
      items: [
        'アイコンサイズ: size={32}（調整可能）',
        '軌道: 長軸14、短軸6、角度45度の楕円',
        'アニメーション: 金色の球体 3 秒、彗星の周回 2 秒、文字のパルス 1.5 秒',
      ],
    },
  },
  note: '完全なドキュメントは次に保存されています: AI_Loading_Component_Migration_Guide.md',
};

export default translation;

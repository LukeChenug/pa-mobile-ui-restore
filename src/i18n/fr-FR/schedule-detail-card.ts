const translation = {
  pageTitle: 'Animation de chargement IA',
  aiLoadingText: 'Generation de la suggestion IA',
  docTitle: "Resume de l'implementation",
  sections: {
    coreComponent: {
      title: 'Composant principal',
      description: 'Composant AILoadingIcon (src/components/feature/AILoadingIcon/)',
      items: [
        'Animation realisee avec motion/react',
        'Sphere doree flottante avec orbite de comete',
        'Effet de profondeur 3D avec gestion des couches z-index',
      ],
    },
    keyDependencies: {
      title: 'Dependances principales',
      items: ['motion ou framer-motion (bibliotheque danimation)', 'React 18+', 'TypeScript'],
    },
    coreFiles: {
      title: 'Fichiers principaux',
      code: `src/components/feature/AILoadingIcon/
|-- index.tsx          # composant principal (236 lignes)
|-- index.module.less  # styles (101 lignes)
|-- svgPaths.ts        # donnees de chemins SVG (4 lignes)`,
    },
    migrationSteps: {
      title: 'Etapes de migration',
      items: [
        'Copiez les fichiers du composant dans le projet cible',
        'Installez les dependances : npm install motion ou npm install framer-motion',
        "Ajustez les chemins d'import si necessaire",
        'Adaptez les styles, comme les tokens de police et les CSS Modules',
        "Testez l'effet de l'animation",
      ],
    },
    usageExample: {
      title: "Exemple d'utilisation",
      code: `import AILoadingIcon from '@/components/feature/AILoadingIcon';

<AILoadingIcon size={32} />
<p className="loading-text">Generation de la suggestion IA</p>`,
    },
    keyParameters: {
      title: 'Parametres cles',
      items: [
        'Taille de licone : size={32} (ajustable)',
        'Orbite : ellipse avec grand axe 14, petit axe 6 et angle de 45 degres',
        'Animation : sphere doree 3 s, comete en orbite 2 s, texte pulse 1,5 s',
      ],
    },
  },
  note: 'Documentation complete enregistree dans : AI_Loading_Component_Migration_Guide.md',
};

export default translation;

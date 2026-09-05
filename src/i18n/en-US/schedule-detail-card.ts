const translation = {
  pageTitle: 'AI Loading Animation',
  aiLoadingText: 'Generating AI suggestion',
  docTitle: 'Implementation Summary',
  sections: {
    coreComponent: {
      title: 'Core Component',
      description: 'AILoadingIcon component (src/components/feature/AILoadingIcon/)',
      items: [
        'Animation powered by motion/react',
        'Floating golden sphere with comet orbit',
        '3D depth effect with z-index layering',
      ],
    },
    keyDependencies: {
      title: 'Key Dependencies',
      items: ['motion or framer-motion (animation library)', 'React 18+', 'TypeScript'],
    },
    coreFiles: {
      title: 'Core Files',
      code: `src/components/feature/AILoadingIcon/
|-- index.tsx          # main component (236 lines)
|-- index.module.less  # styles (101 lines)
|-- svgPaths.ts        # SVG path data (4 lines)`,
    },
    migrationSteps: {
      title: 'Migration Steps',
      items: [
        'Copy the component files into the target project',
        'Install dependencies: npm install motion or npm install framer-motion',
        'Adjust import paths if needed',
        'Adapt styles such as font tokens and CSS Modules',
        'Test the animation behavior',
      ],
    },
    usageExample: {
      title: 'Usage Example',
      code: `import AILoadingIcon from '@/components/feature/AILoadingIcon';

<AILoadingIcon size={32} />
<p className="loading-text">Generating AI suggestion</p>`,
    },
    keyParameters: {
      title: 'Key Parameters',
      items: [
        'Icon size: size={32} (adjustable)',
        'Orbit: ellipse with major axis 14, minor axis 6, 45 degree angle',
        'Animation: golden sphere floats for 3s, comet orbits for 2s, text pulses for 1.5s',
      ],
    },
  },
  note: 'Full documentation saved at: AI_Loading_Component_Migration_Guide.md',
};

export default translation;

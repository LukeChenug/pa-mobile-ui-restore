const translation = {
  pageTitle: 'Animacion de carga de IA',
  aiLoadingText: 'Generando sugerencia de IA',
  docTitle: 'Resumen de implementacion',
  sections: {
    coreComponent: {
      title: 'Componente principal',
      description: 'Componente AILoadingIcon (src/components/feature/AILoadingIcon/)',
      items: [
        'Animacion implementada con motion/react',
        'Esfera dorada flotante con orbita de cometa',
        'Efecto de profundidad 3D con capas z-index',
      ],
    },
    keyDependencies: {
      title: 'Dependencias clave',
      items: ['motion o framer-motion (biblioteca de animacion)', 'React 18+', 'TypeScript'],
    },
    coreFiles: {
      title: 'Archivos principales',
      code: `src/components/feature/AILoadingIcon/
|-- index.tsx          # componente principal (236 lineas)
|-- index.module.less  # estilos (101 lineas)
|-- svgPaths.ts        # datos de rutas SVG (4 lineas)`,
    },
    migrationSteps: {
      title: 'Pasos de migracion',
      items: [
        'Copia los archivos del componente al proyecto de destino',
        'Instala dependencias: npm install motion o npm install framer-motion',
        'Ajusta las rutas de importacion si hace falta',
        'Adapta los estilos, como tokens tipograficos y CSS Modules',
        'Prueba el efecto de la animacion',
      ],
    },
    usageExample: {
      title: 'Ejemplo de uso',
      code: `import AILoadingIcon from '@/components/feature/AILoadingIcon';

<AILoadingIcon size={32} />
<p className="loading-text">Generando sugerencia de IA</p>`,
    },
    keyParameters: {
      title: 'Parametros clave',
      items: [
        'Tamano del icono: size={32} (ajustable)',
        'Orbita: elipse con eje mayor 14, eje menor 6 y angulo de 45 grados',
        'Animacion: esfera dorada 3 s, cometa en orbita 2 s y texto pulsando 1,5 s',
      ],
    },
  },
  note: 'La documentacion completa se guardo en: AI_Loading_Component_Migration_Guide.md',
};

export default translation;

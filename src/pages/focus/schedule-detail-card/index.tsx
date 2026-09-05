import React from 'react';
import { useTranslation } from 'react-i18next';

import AILoadingIcon from '@/components/feature/AILoadingIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'schedule-detail-card' }),
  };
}

export default function ScheduleDetailCardPage() {
  const { t } = useTranslation('schedule-detail-card');
  const coreComponentItems = t('sections.coreComponent.items', { returnObjects: true }) as string[];
  const dependencyItems = t('sections.keyDependencies.items', { returnObjects: true }) as string[];
  const migrationStepItems = t('sections.migrationSteps.items', { returnObjects: true }) as string[];
  const keyParameterItems = t('sections.keyParameters.items', { returnObjects: true }) as string[];

  return (
    <div className={s.container}>
      {/* 卡片容器 */}
      <div className={s.card}>
        {/* 内部卡片（黄色内容） */}
        <div
          className={s.innerCard}
          style={{ backgroundImage: 'url(/assets/motion/Color-bg.svg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          {/* AI 建议生成中 Loading */}
          <div className={s.aiLoadingContainer}>
            <AILoadingIcon size={32} />
            <p className={`cnBodyS ${s.aiLoadingText}`}>{t('aiLoadingText')}</p>
          </div>
        </div>

        {/* 实现方式说明 */}
        <div className={s.documentation}>
          <h3 className={s.docTitle}>{t('docTitle')}</h3>

          <div className={s.docSection}>
            <h4 className={s.docSubtitle}>{t('sections.coreComponent.title')}</h4>
            <p className={s.docText}>{t('sections.coreComponent.description')}</p>
            <ul className={s.docList}>
              {coreComponentItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={s.docSection}>
            <h4 className={s.docSubtitle}>{t('sections.keyDependencies.title')}</h4>
            <ul className={s.docList}>
              {dependencyItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={s.docSection}>
            <h4 className={s.docSubtitle}>{t('sections.coreFiles.title')}</h4>
            <pre className={s.docCode}>
              {t('sections.coreFiles.code')}
            </pre>
          </div>

          <div className={s.docSection}>
            <h4 className={s.docSubtitle}>{t('sections.migrationSteps.title')}</h4>
            <ol className={s.docOrderedList}>
              {migrationStepItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>

          <div className={s.docSection}>
            <h4 className={s.docSubtitle}>{t('sections.usageExample.title')}</h4>
            <pre className={s.docCode}>
              {t('sections.usageExample.code')}
            </pre>
          </div>

          <div className={s.docSection}>
            <h4 className={s.docSubtitle}>{t('sections.keyParameters.title')}</h4>
            <ul className={s.docList}>
              {keyParameterItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className={s.docSection}>
            <p className={s.docNote}>{t('note')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

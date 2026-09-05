import React, { useCallback } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import MeetingNav from '@/components/feature/MeetingNav';
import { PaIconMore, PaIconRecommendTag } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'memory-detail-goal' }),
  };
}

const MemoryDetailGoalPage: React.FC = () => {
  const { t } = useTranslation('memory-detail-goal');
  const handleBack = useCallback(() => goBackOrHome(), []);

  return (
    <div className={s.pageRoot} data-theme="light">
      <header className={s.pageStickyHeader}>
        <MeetingNav
          onBack={handleBack}
          backLabel={t('a11y.back')}
          title={<span className="cnHeadlineMsStrong">{t('pageTitle')}</span>}
          tone="light"
          topOffset={14}
          bottomOffset={12}
          buttonSize={24}
          iconSize={24}
          horizontalPadding={20}
          rightContent={
            <button type="button" className={s.navIconButton} aria-label={t('a11y.more')}>
              <PaIconMore size={24} style={{ color: 'var(--icon-primary)' }} aria-hidden />
            </button>
          }
        />
      </header>

      <div className={s.scrollContent}>
        <div className={s.contentInset}>
          <div className={s.removeNotice} role="note" aria-label={t('a11y.removeNotice')}>
            <PaIconRecommendTag size={12} className={s.noticeIcon} aria-hidden />
            <p className={classNames('cnBodyS', s.noticeText)}>{t('removeNotice')}</p>
          </div>

          <div className={s.mainBlock}>
            <section className={s.summarySection} aria-labelledby="memory-goal-summary">
              <div className={s.summaryHead}>
                <div className={s.summaryMetaRow}>
                  <p id="memory-goal-summary" className={classNames('cnBodyS', s.categoryTag)}>
                    {t('categoryTag')}
                  </p>
                  <span className={classNames('cnBodyXs', s.statusBadge)}>{t('statusActive')}</span>
                </div>
                <div className={s.summaryBody}>
                  <p className={classNames('cnBodyL', s.summaryText)}>{t('summary')}</p>
                  <p className={classNames('cnBodyMTight', s.metaLine)}>{t('recentUse')}</p>
                  <p className={classNames('cnBodyMTight', s.metaLine)}>{t('recordedAt')}</p>
                </div>
              </div>
              <hr className={s.sectionDivider} />
            </section>

            <section className={s.basisSection} aria-labelledby="memory-goal-basis">
              <h2 id="memory-goal-basis" className={classNames('cnBodyMTight', s.basisTitle)}>
                {t('basisTitle')}
              </h2>
              <div className={s.basisBlocks}>
                <div className={classNames('cnBodyS', s.basisBlock)}>
                  <p className={s.basisParagraph}>{t('basisSource.source')}</p>
                  <p className={s.basisParagraph}>{t('basisSource.recordedAt')}</p>
                  <p className={s.basisParagraph}>{t('basisSource.method')}</p>
                </div>
                <div className={classNames('cnBodyS', s.basisBlock)}>
                  <p className={s.basisLabel}>{t('originalExpression.label')}</p>
                  <p className={s.basisQuote}>{t('originalExpression.quote')}</p>
                </div>
                <div className={classNames('cnBodyS', s.basisBlock)}>
                  <p className={s.basisLabel}>{t('systemReasoning.label')}</p>
                  <p className={s.basisParagraph}>{t('systemReasoning.line1')}</p>
                  <p className={s.basisParagraph}>{t('systemReasoning.line2')}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryDetailGoalPage;

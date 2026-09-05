import React, { useCallback, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import showHojoMessage from '@/components/ui/HojoMessage';
import HojoMobileSectionDivider from '@/components/ui/HojoMobileSectionDivider';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const GOAL_ICON_URL = '/assets/pa/icon/business/business-goal.svg';

const SUMMARY_TAG_KEYS = ['summaryDeadlineTag', 'summaryDirectionTag'] as const;

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'gce-goal' }),
  };
}

type TCycleKey = 'oneMonth' | 'threeMonths';
type TDirectionKey = 'clarifyOwner' | 'optimizeProcess' | 'strengthenRisk';

/** 中文展示「状态+目标」；西文有图标表意，仅展示短状态文案 */
function showsGoalNoun(lang: string) {
  return lang === 'zh-CN' || lang === 'zh-HK';
}

const GoalStatusLabel: React.FC<{ stateKey: 'statusPendingSupplement' | 'statusPendingConfirm' }> = ({
  stateKey,
}) => {
  const { t, i18n: i18nInstance } = useTranslation('gce-goal');
  const withGoalNoun = showsGoalNoun(i18nInstance.language);
  const stateText = t(stateKey);

  return (
    <div className={s.statusTexts}>
      {withGoalNoun ? (
        <>
          <span className={classNames('cnBodyMTight', s.statusLabel)}>{stateText}</span>
          <span className={classNames('cnBodyMTight', s.statusLabel)}>{t('statusGoal')}</span>
        </>
      ) : (
        <span className={classNames('cnBodyMTight', s.statusLabel)}>{stateText}</span>
      )}
    </div>
  );
};

const GceGoalPage: React.FC = () => {
  const { t } = useTranslation('gce-goal');
  const [cycle, setCycle] = useState<TCycleKey>('oneMonth');
  const [direction, setDirection] = useState<TDirectionKey>('clarifyOwner');
  const [showConfirmCard, setShowConfirmCard] = useState(true);

  const handleConfirmSelection = useCallback(() => {
    setShowConfirmCard(true);
    showHojoMessage({ content: t('toast.selectionSaved'), showIcon: false });
  }, [t]);

  const handleModify = useCallback(() => {
    setShowConfirmCard(false);
  }, []);

  const handleConfirmGoal = useCallback(() => {
    showHojoMessage({ content: t('toast.goalConfirmed'), showIcon: false });
  }, [t]);

  return (
    <div className={s.page} data-theme="light">
      <div className={s.stack}>
        <article className={s.card} aria-label={t('selectionCardAria')}>
          <div className={s.cardBody}>
            <div className={s.mainBlock}>
              <div className={s.titleBlock}>
                <h2 className={classNames('cnHeadlineMsStrong', s.goalTitle)}>{t('goalTitle')}</h2>
                <p className={classNames('cnBodyMTight', s.goalContent)}>
                  <span className={s.goalContentLabel}>{t('goalContentLabel')}</span>
                  {t('goalContent')}
                </p>
              </div>

              <div className={s.optionGroups}>
                <div className={s.optionGroup}>
                  <p className={classNames('cnBodyS', s.optionLabel)}>{t('cycleLabel')}</p>
                  <div className={s.chipRow} role="group" aria-label={t('cycleLabel')}>
                    {(['oneMonth', 'threeMonths'] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        className={classNames(s.chip, cycle === key && s.chipSelected)}
                        aria-pressed={cycle === key}
                        onClick={() => setCycle(key)}
                      >
                        <span className="cnBodyMTight">{t(`cycle.${key}`)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className={s.optionGroup}>
                  <p className={classNames('cnBodyS', s.optionLabel)}>{t('directionLabel')}</p>
                  <div className={s.chipRow} role="group" aria-label={t('directionLabel')}>
                    {(['clarifyOwner', 'optimizeProcess', 'strengthenRisk'] as const).map((key) => (
                      <button
                        key={key}
                        type="button"
                        className={classNames(s.chip, direction === key && s.chipSelected)}
                        aria-pressed={direction === key}
                        onClick={() => setDirection(key)}
                      >
                        <span className="cnBodyMTight">{t(`direction.${key}`)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <HojoMobileSectionDivider variant="listCard" className={s.divider} />

            <div className={s.cardFooter}>
              <div className={s.statusRow}>
                <HojoRemoteSvgIcon url={GOAL_ICON_URL} className={s.goalIcon} style={{ fontSize: 24 }} />
                <GoalStatusLabel stateKey="statusPendingSupplement" />
              </div>
              <button type="button" className={classNames('cnBodyS', s.primaryBtn)} onClick={handleConfirmSelection}>
                {t('confirmSelection')}
              </button>
            </div>
          </div>
        </article>

        {showConfirmCard && (
          <article className={s.card} aria-label={t('confirmCardAria')}>
            <div className={s.cardBody}>
              <div className={s.mainBlock}>
                <div className={s.titleBlock}>
                  <h2 className={classNames('cnHeadlineMsStrong', s.goalTitle)}>{t('goalTitle')}</h2>
                  <p className={classNames('cnBodyMTight', s.goalContent)}>
                    <span className={s.goalContentLabel}>{t('goalContentLabel')}</span>
                    {t('goalContent')}
                  </p>
                </div>

                <div className={s.summaryBlock}>
                  <div className={s.summaryTags}>
                    {SUMMARY_TAG_KEYS.map((key) => (
                      <span key={key} className={classNames('cnBodyMTight', s.summaryTag)}>
                        {t(key)}
                      </span>
                    ))}
                  </div>
                  <p className={classNames('cnBodyS', s.pendingLine)}>{t('pendingItems')}</p>
                </div>
              </div>

              <HojoMobileSectionDivider variant="listCard" className={s.divider} />

              <div className={s.cardFooter}>
                <div className={s.statusRow}>
                  <HojoRemoteSvgIcon url={GOAL_ICON_URL} className={s.goalIcon} style={{ fontSize: 24 }} />
                  <GoalStatusLabel stateKey="statusPendingConfirm" />
                </div>
                <div className={s.footerActions}>
                  <button type="button" className={classNames('cnBodyS', s.outlineBtn)} onClick={handleModify}>
                    {t('modify')}
                  </button>
                  <button type="button" className={classNames('cnBodyS', s.primaryBtn)} onClick={handleConfirmGoal}>
                    {t('confirm')}
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
};

export default GceGoalPage;

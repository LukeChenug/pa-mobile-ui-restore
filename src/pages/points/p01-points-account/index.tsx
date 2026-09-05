import React, { useCallback, useMemo, useState } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import { PaIconRecommendTag } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS_PA = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons';
const ICON_BUSINESS_POINT = `${OSS_PA}/icon-business-point.svg`;

type TRecordTab = 'usage' | 'gain';

interface IUsageRecord {
  id: string;
  titleKey: string;
  changeKey: string;
  timeKey: string;
  balanceKey: string;
}

interface IGainRecord {
  id: string;
  titleKey: string;
  changeKey: string;
  timeKey: string;
  metaKey: string;
}

const USAGE_RECORDS: IUsageRecord[] = [
  { id: 'u1', titleKey: 'usage1Title', changeKey: 'usage1Change', timeKey: 'usage1Time', balanceKey: 'usage1Balance' },
  { id: 'u2', titleKey: 'usage2Title', changeKey: 'usage2Change', timeKey: 'usage2Time', balanceKey: 'usage2Balance' },
  { id: 'u3', titleKey: 'usage3Title', changeKey: 'usage3Change', timeKey: 'usage3Time', balanceKey: 'usage3Balance' },
  { id: 'u4', titleKey: 'usage4Title', changeKey: 'usage4Change', timeKey: 'usage4Time', balanceKey: 'usage4Balance' },
  { id: 'u5', titleKey: 'usage5Title', changeKey: 'usage5Change', timeKey: 'usage5Time', balanceKey: 'usage5Balance' },
  { id: 'u6', titleKey: 'usage6Title', changeKey: 'usage6Change', timeKey: 'usage6Time', balanceKey: 'usage6Balance' },
];

const GAIN_RECORDS: IGainRecord[] = [
  { id: 'g1', titleKey: 'gain1Title', changeKey: 'gain1Change', timeKey: 'gain1Time', metaKey: 'gain1Meta' },
  { id: 'g2', titleKey: 'gain2Title', changeKey: 'gain2Change', timeKey: 'gain2Time', metaKey: 'gain2Meta' },
  { id: 'g3', titleKey: 'gain3Title', changeKey: 'gain3Change', timeKey: 'gain3Time', metaKey: 'gain3Meta' },
  { id: 'g4', titleKey: 'gain4Title', changeKey: 'gain4Change', timeKey: 'gain4Time', metaKey: 'gain4Meta' },
  { id: 'g5', titleKey: 'gain5Title', changeKey: 'gain5Change', timeKey: 'gain5Time', metaKey: 'gain5Meta' },
  { id: 'g6', titleKey: 'gain6Title', changeKey: 'gain6Change', timeKey: 'gain6Time', metaKey: 'gain6Meta' },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'points-p01' }),
  };
}

export default function PointsAccountP01Page() {
  const { t } = useTranslation('points-p01');
  const [activeTab, setActiveTab] = useState<TRecordTab>('usage');

  const onBack = useCallback(() => {
    window.history.back?.();
  }, []);

  const goRules = useCallback(() => {
    history?.push('/points/p02-points-consumption-rules');
  }, []);

  const headerRight = useMemo(
    () => (
      <button type="button" className={classNames('cnBodyM', s.rulesLink)} onClick={goRules}>
        {t('headerRules')}
      </button>
    ),
    [goRules, t],
  );

  return (
    <div className={s.page} data-theme="light">
      <HojoHeader
        title={t('pageTitle')}
        backgroundColor="transparent"
        onBack={onBack}
        rightContent={headerRight}
      />

      <main className={s.main}>
        <HojoMobileCard maxWidth="full" as="section" className={s.accountCard} aria-label={t('accountSectionAria')}>
          <div className={s.pointsOverview}>
            <div className={s.pointsBlock}>
              <span className={classNames('cnBodyM', s.pointsLabel)}>{t('availableLabel')}</span>
              <span className={s.pointsValueWrap}>
                <strong className={classNames('cnAiDisplayMsStrong', s.pointsValue)}>{t('availableValue')}</strong>
                <span className={classNames('cnBodyM', s.pointsUnit)}>{t('pointsUnit')}</span>
              </span>
            </div>
            <span className={s.pointsDivider} aria-hidden />
            <div className={s.pointsBlock}>
              <span className={classNames('cnBodyM', s.pointsLabel)}>{t('usedMonthLabel')}</span>
              <span className={s.pointsValueWrap}>
                <strong className={classNames('cnAiDisplayMsStrong', s.pointsValueDark)}>{t('usedMonthValue')}</strong>
                <span className={classNames('cnBodyM', s.pointsUnit)}>{t('pointsUnit')}</span>
              </span>
            </div>
          </div>

          <div className={s.expireTip} role="note" aria-label={t('expireTipAria')}>
            <PaIconRecommendTag size={16} className={s.expireTipIcon} style={{ opacity: 0.7 }} />
            <span className="cnBodyS">{t('expireTip')}</span>
          </div>
        </HojoMobileCard>

        <HojoMobileCard maxWidth="full" as="section" className={s.recordCard} aria-label={t('recordSectionAria')}>
          <div className={s.recordTabs} role="tablist" aria-label={t('recordTabsAria')}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'usage'}
              className={classNames(
                s.tabItem,
                activeTab === 'usage' ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                activeTab === 'usage' && s.tabItemActive,
              )}
              onClick={() => setActiveTab('usage')}
            >
              {t('tabUsage')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'gain'}
              className={classNames(
                s.tabItem,
                activeTab === 'gain' ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                activeTab === 'gain' && s.tabItemActive,
              )}
              onClick={() => setActiveTab('gain')}
            >
              {t('tabGain')}
            </button>
          </div>

          <div
            className={s.recordList}
            role="tabpanel"
            hidden={activeTab !== 'usage'}
            aria-hidden={activeTab !== 'usage'}
          >
            {USAGE_RECORDS.map((item) => (
              <article key={item.id} className={s.recordItem}>
                <div className={s.recordMain}>
                  <h2 className={classNames('cnHeadlineMs', s.recordTitle)}>{t(item.titleKey)}</h2>
                  <span className={classNames('cnAiHeadlineXsStrong', s.recordChange)}>
                    <img className={s.coinIcon} src={ICON_BUSINESS_POINT} alt="" />
                    {t(item.changeKey)}
                  </span>
                </div>
                <div className={s.recordSub}>
                  <span className={classNames('cnBodyS', s.recordTime)}>{t(item.timeKey)}</span>
                  <span className={classNames('cnBodyS', s.recordBalance)}>{t(item.balanceKey)}</span>
                </div>
              </article>
            ))}
          </div>

          <div
            className={s.recordList}
            role="tabpanel"
            hidden={activeTab !== 'gain'}
            aria-hidden={activeTab !== 'gain'}
          >
            {GAIN_RECORDS.map((item) => (
              <article key={item.id} className={s.recordItem}>
                <div className={s.recordMain}>
                  <h2 className={classNames('cnHeadlineMs', s.recordTitle)}>{t(item.titleKey)}</h2>
                  <span className={classNames('cnAiHeadlineXsStrong', s.recordChange)}>
                    <img className={s.coinIcon} src={ICON_BUSINESS_POINT} alt="" />
                    {t(item.changeKey)}
                  </span>
                </div>
                <div className={s.recordSub}>
                  <span className={classNames('cnBodyS', s.recordTime)}>{t(item.timeKey)}</span>
                  <span className={classNames('cnBodyS', s.recordBalance)}>{t(item.metaKey)}</span>
                </div>
              </article>
            ))}
          </div>
        </HojoMobileCard>
      </main>
    </div>
  );
}

import React, { useCallback, useMemo } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import {
  PaBizIconKnowledge,
  PaBizIconRecord,
  PaBizIconTabFocusActive,
  PaBizIconTranslation,
  type IPaSystemIconProps,
} from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS_PA = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons';
const ICON_BUSINESS_POINT = `${OSS_PA}/icon-business-point.svg`;

type TServiceIcon = React.FC<IPaSystemIconProps>;

interface IConsumptionRuleItem {
  id: string;
  Icon: TServiceIcon;
  titleKey: string;
  unitKey: string;
  costKey: string;
}

const CONSUMPTION_RULES: IConsumptionRuleItem[] = [
  {
    id: 'meetingRecording',
    Icon: PaBizIconRecord,
    titleKey: 'rule1Title',
    unitKey: 'rule1Unit',
    costKey: 'rule1Cost',
  },
  {
    id: 'realTimeTranslation',
    Icon: PaBizIconTranslation,
    titleKey: 'rule2Title',
    unitKey: 'rule2Unit',
    costKey: 'rule2Cost',
  },
  {
    id: 'deepResearch',
    Icon: PaBizIconKnowledge,
    titleKey: 'rule3Title',
    unitKey: 'rule3Unit',
    costKey: 'rule3Cost',
  },
  {
    id: 'deepWorkTasks',
    Icon: PaBizIconKnowledge,
    titleKey: 'rule4Title',
    unitKey: 'rule4Unit',
    costKey: 'rule4Cost',
  },
  {
    id: 'preMeetingPrep',
    Icon: PaBizIconTabFocusActive,
    titleKey: 'rule5Title',
    unitKey: 'rule5Unit',
    costKey: 'rule5Cost',
  },
];

const renderServiceIcon = (Icon: TServiceIcon) => (
  <span className={s.serviceIcon} aria-hidden>
    <Icon size={16} />
  </span>
);

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'points-p02' }),
  };
}

export default function PointsConsumptionRulesP02Page() {
  const { t } = useTranslation('points-p02');

  const onBack = useCallback(() => {
    window.history.back?.();
  }, []);

  const ruleCards = useMemo(
    () =>
      CONSUMPTION_RULES.map((item) => {
        const { Icon } = item;
        return (
          <li key={item.id} className={s.ruleListItem}>
            <HojoMobileCard maxWidth="full" as="article" className={s.ruleCard} aria-label={t(item.titleKey)}>
              <div className={s.ruleBody}>
                <div className={s.ruleTopRow}>
                  <div className={s.ruleTitleRow}>
                    {renderServiceIcon(Icon)}
                    <h2 className={classNames('cnHeadlineMsStrong', s.ruleTitle)}>{t(item.titleKey)}</h2>
                  </div>
                  <span className={classNames('cnAiHeadlineXsStrong', s.ruleCost)}>
                    <img className={s.coinIcon} src={ICON_BUSINESS_POINT} alt="" />
                    {t(item.costKey)}
                  </span>
                </div>
                <p className={classNames('cnBodyS', s.ruleUnit)}>{t(item.unitKey)}</p>
              </div>
            </HojoMobileCard>
          </li>
        );
      }),
    [t],
  );

  return (
    <div className={s.page} data-theme="light">
      <HojoHeader backgroundColor="transparent" onBack={onBack} />

      <main className={s.main}>
        <header className={s.hero}>
          <h1 className={classNames('cnHeadlineCustom', s.heroTitle)}>{t('pageTitle')}</h1>
          <p className={classNames('cnBodyM', s.heroIntro)}>{t('pageIntro')}</p>
        </header>

        <ul className={s.ruleList} aria-label={t('listAria')}>
          {ruleCards}
        </ul>
      </main>
    </div>
  );
}

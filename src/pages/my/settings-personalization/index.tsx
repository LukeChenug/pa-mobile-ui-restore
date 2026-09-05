import React, { useCallback, useMemo, useState } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import { PaIconRecommendTag } from '@/components/ui/pa-icons';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'settings-personalization' }),
  };
}

export default function SettingsPersonalizationPage() {
  const { t } = useTranslation('settings-personalization');
  const [recommendEnabled, setRecommendEnabled] = useState(true);
  const [memoryEnabled, setMemoryEnabled] = useState(true);

  const rows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'model',
        type: 'link',
        title: t('items.preferredModel.title'),
        description: t('items.preferredModel.desc'),
        value: t('items.preferredModel.value'),
        onClick: () => history?.push('/my/settings-preferred-model'),
      },
      {
        id: 'recommend',
        type: 'switch',
        title: t('items.recommendation.title'),
        titleSuffix: <PaIconRecommendTag className={s.recommendTagIcon} />,
        description: t('items.recommendation.desc'),
        checked: recommendEnabled,
        onToggle: setRecommendEnabled,
      },
      {
        id: 'memory',
        type: 'switch',
        title: t('items.savedMemory.title'),
        description: t('items.savedMemory.desc'),
        checked: memoryEnabled,
        onToggle: setMemoryEnabled,
      },
    ],
    [memoryEnabled, recommendEnabled, t],
  );

  const handleBack = useCallback(() => goBackOrHome(), []);

  return (
    <div className={s.container}>
      <MobileSettingsTopBar title={t('pageTitle')} onBack={handleBack} backAriaLabel={t('a11y.back')} />
      <div className={s.scroll}>
        <HojoMobileSettingsList items={rows} className={s.list} />
      </div>
    </div>
  );
}

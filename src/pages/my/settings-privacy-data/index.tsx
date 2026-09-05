import React, { useCallback, useMemo } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'settings-privacy-data' }),
  };
}

export default function SettingsPrivacyDataPage() {
  const { t } = useTranslation('settings-privacy-data');

  const rows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'export-data',
        type: 'link',
        title: t('items.exportData.title'),
        description: t('items.exportData.desc'),
        onClick: () => history?.push('/my/export-data-email'),
      },
      {
        id: 'privacy-policy',
        type: 'link',
        title: t('items.privacyPolicy.title'),
      },
      {
        id: 'terms-of-service',
        type: 'link',
        title: t('items.termsOfService.title'),
      },
    ],
    [t],
  );

  const handleBack = useCallback(() => goBackOrHome(), []);

  return (
    <div className={s.container}>
      <MobileSettingsTopBar title={t('pageTitle')} onBack={handleBack} backAriaLabel={t('a11y.back')} />
      <div className={s.scroll}>
        <HojoMobileSettingsList items={rows} className={s.list} rowClassName={s.listRow} />
      </div>
    </div>
  );
}

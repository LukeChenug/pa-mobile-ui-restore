import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import styles from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'settings-sound-management' }),
  };
}

export default function SettingsSoundManagementPage() {
  const { t: translate } = useTranslation('settings-sound-management');
  const handleBack = useCallback(() => goBackOrHome(), []);

  const rows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'timbre',
        type: 'link',
        title: translate('items.timbre.title'),
      },
      {
        id: 'voiceprint',
        type: 'link',
        title: translate('items.voiceprint.title'),
      },
    ],
    [translate],
  );

  return (
    <div className={styles.container}>
      <MobileSettingsTopBar
        title={translate('pageTitle')}
        onBack={handleBack}
        backAriaLabel={translate('a11y.back')}
      />
      <div className={styles.scroll}>
        <HojoMobileSettingsList items={rows} className={styles.list} rowClassName={styles.listRow} />
      </div>
    </div>
  );
}

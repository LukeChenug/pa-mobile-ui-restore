import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import styles from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'settings-account-subscription' }),
  };
}

export default function SettingsAccountSubscriptionPage() {
  const { t: translate } = useTranslation('settings-account-subscription');
  const handleBack = useCallback(() => goBackOrHome(), []);

  const rows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'email',
        type: 'link',
        title: translate('items.email.title'),
        value: translate('items.email.value'),
        showChevron: false,
      },
      {
        id: 'plan',
        type: 'link',
        title: translate('items.plan.title'),
        value: translate('items.plan.value'),
      },
      {
        id: 'orders',
        type: 'link',
        title: translate('items.orders.title'),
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

        <div className={styles.deleteCard}>
          <div className={styles.deleteTitleRow}>
            <span className={styles.warningIcon} aria-hidden>
              !
            </span>
            <span className={`cnBodyMTight ${styles.deleteTitle}`}>
              {translate('items.deleteAccount.title')}
            </span>
          </div>
          <div className={styles.deleteTail}>
            <p className={`cnBodyS ${styles.deleteDesc}`}>{translate('items.deleteAccount.desc')}</p>
            <span className={styles.chevron} aria-hidden>
              ›
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

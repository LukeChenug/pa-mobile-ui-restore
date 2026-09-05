import React, { useCallback, useMemo } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import HojoMobileSectionDivider from '@/components/ui/HojoMobileSectionDivider';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'settings-categories' }),
  };
}

export default function SettingsCategoriesPage() {
  const { t } = useTranslation('settings-categories');

  const generalRows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'personalization',
        type: 'link',
        title: t('items.personalization'),
        onClick: () => history?.push('/my/settings-personalization'),
      },
      {
        id: 'sound',
        type: 'link',
        title: t('items.soundManagement'),
        onClick: () => history?.push('/my/settings-sound-management'),
      },
      {
        id: 'notification',
        type: 'link',
        title: t('items.messageNotification'),
        onClick: () => history?.push('/my/settings-message-notification'),
      },
      {
        id: 'language',
        type: 'link',
        title: t('items.preferredLanguage'),
        value: t('languageCurrent'),
        onClick: () => history?.push('/my/settings-preferred-language'),
      },
      {
        id: 'account',
        type: 'link',
        title: t('items.accountSubscription'),
        onClick: () => history?.push('/my/settings-account-subscription'),
      },
      {
        id: 'permissions',
        type: 'link',
        title: t('items.systemPermissions'),
        onClick: () => history?.push('/my/settings-privacy-data'),
      },
    ],
    [t],
  );

  const userDataRows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      { id: 'memory', type: 'link', title: t('items.userMemory') },
      {
        id: 'privacy',
        type: 'link',
        title: t('items.privacyData'),
        onClick: () => history?.push('/my/settings-privacy-data'),
      },
    ],
    [t],
  );

  const handleBack = useCallback(() => goBackOrHome(), []);

  return (
    <div className={s.container}>
      <MobileSettingsTopBar onBack={handleBack} backAriaLabel={t('a11y.back')} />

      <div className={s.scroll}>
        <div className={s.block}>
          <div className={s.sectionTitle}>
            <span className={`cnHeadlineXsStrong ${s.sectionTitleText}`}>{t('sections.general')}</span>
          </div>
          <HojoMobileSettingsList items={generalRows} showDividers={false} />
        </div>

        <HojoMobileSectionDivider />

        <div className={s.block}>
          <div className={s.sectionTitle}>
            <span className={`cnHeadlineXsStrong ${s.sectionTitleText}`}>{t('sections.userData')}</span>
          </div>
          <HojoMobileSettingsList items={userDataRows} showDividers={false} />
        </div>
      </div>
    </div>
  );
}

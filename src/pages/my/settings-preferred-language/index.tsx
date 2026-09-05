import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import styles from './index.module.less';

type TLanguageId = 'en-US' | 'zh-CN' | 'zh-HK' | 'fr-FR' | 'es-ES' | 'ja-JP';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'settings-preferred-language' }),
  };
}

export default function SettingsPreferredLanguagePage() {
  const { t: translate } = useTranslation('settings-preferred-language');
  const [selectedLanguage, setSelectedLanguage] = useState<TLanguageId>('zh-CN');
  const handleBack = useCallback(() => goBackOrHome(), []);

  const rows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'en-US',
        type: 'single-select',
        title: translate('items.english.title'),
        description: translate('items.english.desc'),
        checked: selectedLanguage === 'en-US',
        onClick: () => setSelectedLanguage('en-US'),
      },
      {
        id: 'zh-CN',
        type: 'single-select',
        title: translate('items.zhCn.title'),
        description: translate('items.zhCn.desc'),
        checked: selectedLanguage === 'zh-CN',
        onClick: () => setSelectedLanguage('zh-CN'),
      },
      {
        id: 'zh-HK',
        type: 'single-select',
        title: translate('items.zhHk.title'),
        description: translate('items.zhHk.desc'),
        checked: selectedLanguage === 'zh-HK',
        onClick: () => setSelectedLanguage('zh-HK'),
      },
      {
        id: 'fr-FR',
        type: 'single-select',
        title: translate('items.fr.title'),
        description: translate('items.fr.desc'),
        checked: selectedLanguage === 'fr-FR',
        onClick: () => setSelectedLanguage('fr-FR'),
      },
      {
        id: 'es-ES',
        type: 'single-select',
        title: translate('items.es.title'),
        description: translate('items.es.desc'),
        checked: selectedLanguage === 'es-ES',
        onClick: () => setSelectedLanguage('es-ES'),
      },
      {
        id: 'ja-JP',
        type: 'single-select',
        title: translate('items.ja.title'),
        description: translate('items.ja.desc'),
        checked: selectedLanguage === 'ja-JP',
        onClick: () => setSelectedLanguage('ja-JP'),
      },
    ],
    [selectedLanguage, translate],
  );

  return (
    <div className={styles.container}>
      <MobileSettingsTopBar
        title={translate('pageTitle')}
        onBack={handleBack}
        backAriaLabel={translate('a11y.back')}
      />
      <div className={styles.scroll}>
        <HojoMobileSettingsList items={rows} className={styles.list} />
      </div>
    </div>
  );
}

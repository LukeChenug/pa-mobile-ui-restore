import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

type TModelId = 'chatgpt' | 'gemini' | 'claude';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'settings-preferred-model' }),
  };
}

export default function SettingsPreferredModelPage() {
  const { t } = useTranslation('settings-preferred-model');
  const [selectedModel, setSelectedModel] = useState<TModelId>('chatgpt');

  const rows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'chatgpt',
        type: 'single-select',
        title: t('items.chatgpt.title'),
        description: t('items.chatgpt.desc'),
        checked: selectedModel === 'chatgpt',
        onClick: () => setSelectedModel('chatgpt'),
      },
      {
        id: 'gemini',
        type: 'single-select',
        title: t('items.gemini.title'),
        description: t('items.gemini.desc'),
        checked: selectedModel === 'gemini',
        onClick: () => setSelectedModel('gemini'),
      },
      {
        id: 'claude',
        type: 'single-select',
        title: t('items.claude.title'),
        description: t('items.claude.desc'),
        checked: selectedModel === 'claude',
        onClick: () => setSelectedModel('claude'),
      },
    ],
    [selectedModel, t],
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

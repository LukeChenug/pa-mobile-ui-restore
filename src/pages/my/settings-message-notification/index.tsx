import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'settings-message-notification' }),
  };
}

export default function SettingsMessageNotificationPage() {
  const { t } = useTranslation('settings-message-notification');

  const [pushEnabled, setPushEnabled] = useState(true);
  const [agentTaskEnabled, setAgentTaskEnabled] = useState(true);
  const [calendarReminderEnabled, setCalendarReminderEnabled] = useState(true);
  const [productUpdatesEnabled, setProductUpdatesEnabled] = useState(true);

  const topRows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'push-notification',
        type: 'switch',
        title: t('items.pushNotification.title'),
        description: t('items.pushNotification.desc'),
        checked: pushEnabled,
        onToggle: setPushEnabled,
      },
    ],
    [pushEnabled, t],
  );

  const channelRows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'calendar',
        type: 'multi-select',
        density: 'compact',
        title: t('items.calendar.title'),
        description: t('items.calendar.desc'),
        checked: calendarReminderEnabled,
        onClick: () => setCalendarReminderEnabled((prev) => !prev),
      },
      {
        id: 'product',
        type: 'multi-select',
        density: 'compact',
        title: t('items.product.title'),
        description: t('items.product.desc'),
        checked: productUpdatesEnabled,
        onClick: () => setProductUpdatesEnabled((prev) => !prev),
      },
    ],
    [calendarReminderEnabled, productUpdatesEnabled, t],
  );

  const bottomRows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'agent-task',
        type: 'switch',
        title: t('items.agentTask.title'),
        description: t('items.agentTask.desc'),
        checked: agentTaskEnabled,
        onToggle: setAgentTaskEnabled,
      },
    ],
    [agentTaskEnabled, t],
  );

  const handleBack = useCallback(() => goBackOrHome(), []);

  return (
    <div className={s.container}>
      <MobileSettingsTopBar title={t('pageTitle')} onBack={handleBack} backAriaLabel={t('a11y.back')} />
      <div className={s.scroll}>
        <div className={s.section}>
          <HojoMobileSettingsList items={topRows} showDividers={false} />
        </div>

        <div className={s.channelCard}>
          <HojoMobileSettingsList items={channelRows} />
        </div>

        <div className={s.section}>
          <HojoMobileSettingsList items={bottomRows} showDividers={false} />
        </div>
      </div>
    </div>
  );
}

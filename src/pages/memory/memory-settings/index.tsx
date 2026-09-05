import React, { useCallback, useMemo, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import MeetingNav from '@/components/feature/MeetingNav';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import HojoMobileSettingsSwitch from '@/components/ui/HojoMobileSettingsSwitch';
import { PaIconChevronRight, PaIconRecommendTag } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import {
  DEFAULT_MEMORY_CHANNEL_STATE,
  MEMORY_CHANNEL_IDS,
  type TMemoryChannelId,
} from './memory-channel-ids';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'memory-settings' }),
  };
};

const MemorySettingsPage: React.FC = () => {
  const { t } = useTranslation('memory-settings');
  const [memoryEnabled, setMemoryEnabled] = useState(true);
  const [channels, setChannels] = useState(DEFAULT_MEMORY_CHANNEL_STATE);

  const handleBack = useCallback(() => goBackOrHome(), []);

  const toggleChannel = useCallback((id: TMemoryChannelId) => {
    if (!memoryEnabled) return;
    setChannels((prev) => ({ ...prev, [id]: !prev[id] }));
  }, [memoryEnabled]);

  const channelRows = useMemo<THojoMobileSettingsListItem[]>(
    () =>
      MEMORY_CHANNEL_IDS.map((id) => ({
        id,
        type: 'multi-select' as const,
        density: 'compact' as const,
        title: t(`channels.${id}`),
        checked: channels[id],
        disabled: !memoryEnabled,
        onClick: () => toggleChannel(id),
      })),
    [channels, memoryEnabled, t, toggleChannel],
  );

  const linkRows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'manage',
        type: 'link',
        title: t('links.manage.title'),
        onClick: () => undefined,
      },
      {
        id: 'auth',
        type: 'link',
        title: t('links.auth.title'),
        onClick: () => undefined,
      },
      {
        id: 'export',
        type: 'link',
        title: t('links.export.title'),
        description: t('links.export.desc'),
        onClick: () => undefined,
      },
    ],
    [t],
  );

  return (
    <div className={s.pageRoot} data-theme="light">
      <header className={s.pageStickyHeader}>
        <MeetingNav
          onBack={handleBack}
          backLabel={t('a11y.back')}
          title={<span className="cnHeadlineMsStrong">{t('pageTitle')}</span>}
          tone="light"
          topOffset={14}
          bottomOffset={12}
          buttonSize={24}
          iconSize={24}
          horizontalPadding={20}
        />
      </header>

      <div className={s.scrollContent}>
        <div className={s.contentInset}>
          <section className={s.featureSection} aria-labelledby="memory-settings-feature">
            <div className={s.featureHead}>
              <div className={s.featureText}>
                <div className={s.featureTitleRow}>
                  <span id="memory-settings-feature" className={classNames('cnHeadlineMs', s.featureTitle)}>
                    {t('feature.title')}
                  </span>
                  <PaIconRecommendTag size={16} className={s.infoIcon} aria-hidden />
                </div>
                <p className={classNames('cnBodyS', s.featureDesc)}>{t('feature.desc')}</p>
              </div>
              <HojoMobileSettingsSwitch
                checked={memoryEnabled}
                onChange={setMemoryEnabled}
                ariaLabel={t('a11y.memoryFeature')}
              />
            </div>

            <div className={s.channelCard}>
              <HojoMobileSettingsList
                items={channelRows}
                rowPaddingX="none"
                rowPaddingY="none"
                dividerVariant="card"
              />
            </div>
          </section>

          <section className={s.linkSection} aria-label={t('pageTitle')}>
            <HojoMobileSettingsList items={linkRows} rowClassName={s.linkRow} />
          </section>

          <button type="button" className={s.deleteCard} aria-label={t('a11y.deleteMemory')}>
            <div className={s.deleteMain}>
              <p className={classNames('cnHeadlineMs', s.deleteTitle)}>{t('delete.title')}</p>
              <p className={classNames('cnBodyS', s.deleteDesc)}>{t('delete.desc')}</p>
            </div>
            <PaIconChevronRight size={16} className={s.deleteChevron} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MemorySettingsPage;

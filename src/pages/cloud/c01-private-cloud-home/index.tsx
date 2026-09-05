import React, { useCallback, useMemo } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoButton from '@/components/ui/HojoButton';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import {
  getPaIconAssetSrc,
  PaBizIconChapterAlt,
  PaBizIconKnowledge,
  PaBizIconMeeting,
  PaBizIconRelatedKnowledge,
  PaBizIconRelatedMaterials,
  PaBizIconTabFocusActive,
  PaBizIconTranslation,
  PaIconQueueLoading,
  type IPaSystemIconProps,
} from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const STORAGE_CLOUD = 'my/personal-center-icon-storage-cloud.svg';
const MEMORY_ICON_SRC =
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/icon-business-thinking.svg';
const STORAGE_USED_PCT = 64;
const PROGRESS_FILL_RATIO = 0.5825;

type DataRowIcon = React.FC<IPaSystemIconProps>;

const renderDataRowIcon = (Icon: DataRowIcon) => (
  <span className={s.dataMgmtIconTile} aria-hidden>
    <Icon size={24} />
  </span>
);

const renderDataRowIconImg = (src: string) => (
  <span className={s.dataMgmtIconTile} aria-hidden>
    <img src={src} alt="" className={s.dataMgmtIconImg} width={24} height={24} decoding="async" />
  </span>
);

export function pageConfig() {
  return {
    title: i18n.t('c01PrivateCloudHomePageTitle', { ns: 'message-knowledge' }),
  };
}

export default function PrivateCloudHomePage() {
  const { t } = useTranslation('message-knowledge');

  const onBack = useCallback(() => {
    history?.push('/knowledge/k01-knowledge-home');
  }, []);

  const goUpload = useCallback(() => {
    history?.push('/cloud/c01-upload-detail');
  }, []);

  const goViewSpace = useCallback(() => {
    history?.push('/cloud/c01-private-cloud');
  }, []);

  const goMeetingDataMgmt = useCallback(() => {
    history?.push('/cloud/c01-meeting-data-mgmt');
  }, []);

  const dataMgmtItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'knowledge',
        type: 'icon-link',
        title: t('c01HomeRowKnowledge'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIcon(PaBizIconRelatedKnowledge),
      },
      {
        id: 'memory',
        type: 'icon-link',
        title: t('c01HomeRowMemory'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIconImg(MEMORY_ICON_SRC),
      },
      {
        id: 'contacts',
        type: 'icon-link',
        title: t('c01HomeRowContacts'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIcon(PaBizIconRelatedMaterials),
        onClick: goMeetingDataMgmt,
      },
      {
        id: 'translation',
        type: 'icon-link',
        title: t('c01HomeRowTranslation'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIcon(PaBizIconTranslation),
        value: t('c01HomeSizeTranslation'),
        valueTone: 'secondary',
      },
      {
        id: 'deepResearch',
        type: 'icon-link',
        title: t('c01HomeRowDeepResearch'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIcon(PaBizIconKnowledge),
        value: t('c01HomeSizeDeepResearch'),
        valueTone: 'secondary',
      },
      {
        id: 'scheduleTasks',
        type: 'icon-link',
        title: t('c01HomeRowScheduleTasks'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIcon(PaBizIconTabFocusActive),
        value: t('c01HomeSizeScheduleTasks'),
        valueTone: 'secondary',
      },
      {
        id: 'chatAttachments',
        type: 'icon-link',
        title: t('c01HomeRowChatAttachments'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIcon(PaBizIconMeeting),
        value: t('c01HomeSizeChatAttachments'),
        valueTone: 'secondary',
      },
      {
        id: 'notes',
        type: 'icon-link',
        title: t('c01HomeRowNotes'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIcon(PaBizIconKnowledge),
        value: t('c01HomeSizeNotes'),
        valueTone: 'secondary',
      },
      {
        id: 'localUpload',
        type: 'icon-link',
        title: t('c01HomeRowLocalUpload'),
        titleClassName: 'cnBodyL',
        icon: renderDataRowIcon(PaBizIconChapterAlt),
        value: t('c01HomeSizeLocalUpload'),
        valueTone: 'secondary',
      },
    ],
    [goMeetingDataMgmt, t],
  );

  return (
    <div className={s.page} data-theme="light">
      <HojoHeader title={t('c01PageTitle')} backgroundColor="transparent" onBack={onBack} />

      <main className={s.main}>
        <HojoMobileCard maxWidth="full" as="section" className={s.surfaceCard} aria-label={t('c01HomeStorageSectionAria')}>
          <div className={s.storageTop}>
            <div className={s.storageLeft}>
              <div className={s.storageIconSq} aria-hidden>
                <img
                  src={getPaIconAssetSrc(STORAGE_CLOUD)}
                  alt=""
                  className={s.storageIconImg}
                  width={28}
                  height={28}
                  decoding="async"
                />
              </div>
              <div className={s.storageTitles}>
                <p className={`cnHeadlineXsStrong ${s.storageTitle}`}>{t('c01StorageTitle')}</p>
                <p className={`cnBodyMTight ${s.storageMeta}`}>{t('c01HomeStorageFiles')}</p>
              </div>
            </div>
            <div className={s.storageSync} role="status" aria-live="polite" aria-label={t('c01HomeSyncingAria')}>
              <PaIconQueueLoading size={16} className={s.storageSyncIcon} style={{ color: 'var(--text-bt-default)' }} />
              <p className={`cnBodyS ${s.storageSyncLabel}`}>{t('c01HomeSyncing')}</p>
            </div>
          </div>

          <div className={s.storageBottom}>
            <div className={s.storageStatRow}>
              <div className={s.pctBlock}>
                <p className={`cnHeadlineMStrong ${s.pct}`}>{t('c01HomeStoragePct')}</p>
                <p className={`cnBodyMTight ${s.usedLabel}`}>{t('c01HomeUsedLabel')}</p>
              </div>
              <div className={s.capacity}>
                <p className={`cnBodyMTight ${s.capacityUsed}`}>{t('c01HomeStorageUsed')}</p>
                <p className={`cnBodyMTight ${s.capacityTotal}`}>{t('c01HomeStorageTotal')}</p>
              </div>
            </div>
            <div
              className={s.progress}
              role="progressbar"
              aria-valuenow={STORAGE_USED_PCT}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t('c01HomeStorageProgressAria')}
            >
              <div className={s.progressTrack} />
              <div className={s.progressFill} style={{ width: `${PROGRESS_FILL_RATIO * 100}%` }} />
            </div>
            <div className={s.storageActions}>
              <HojoButton variant="white" size="large" className={`cnBodyM ${s.storageActionBtn}`} onClick={goUpload}>
                {t('c01HomeUploadBtn')}
              </HojoButton>
              <HojoButton variant="default" size="large" className={`cnBodyM ${s.storageActionBtn}`} onClick={goViewSpace}>
                {t('c01HomeViewSpaceBtn')}
              </HojoButton>
            </div>
          </div>
        </HojoMobileCard>

        <HojoMobileCard maxWidth="full" as="section" className={s.dataMgmtCard} aria-label={t('c01HomeDataMgmtSectionAria')}>
          <h2 className={`cnHeadlineXsStrong ${s.dataMgmtTitle}`}>{t('c01HomeDataMgmtTitle')}</h2>
          <HojoMobileSettingsList
            items={dataMgmtItems}
            className={s.dataMgmtList}
            rowClassName={s.dataMgmtRow}
            showDividers
            dividerVariant="card"
            rowPaddingX="none"
          />
        </HojoMobileCard>
      </main>
    </div>
  );
}

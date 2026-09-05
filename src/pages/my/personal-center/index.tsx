import React, { useCallback, useMemo } from 'react';
import { history } from 'ice';
import { useTranslation } from 'react-i18next';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import {
  getPaIconAssetSrc,
  PaIconAccount,
  PaIconAutoKnowledge,
  PaIconChevronRight,
  PaIconLanguage,
  PaIconLogout,
  PaIconMemory,
  PaIconNotification,
  PaIconPersonalization,
  PaIconPrivacy,
  PaIconSound,
  type IPaSystemIconProps,
} from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const AVATAR = '/assets/my/personal-center-avatar.png';
const HERO_BG = '/assets/my/personal-center-hero-bg.png';
const INVITE_BG = '/assets/my/personal-center-invite-bg.png';

/** 本期不上线 Invite 营销 Banner；改为 `true` 可恢复 */
const SHOW_INVITE_MARKETING_BANNER = false;

const FOOTER_MARK = 'my/personal-center-footer-mark.svg';
const STORAGE_CLOUD = 'my/personal-center-icon-storage-cloud.svg';
type IconKey =
  | 'autoKnowledge'
  | 'personalization'
  | 'sound'
  | 'notification'
  | 'language'
  | 'account'
  | 'memory'
  | 'privacy'
  | 'logout';

const MENU_ICON_COMPONENTS: Record<IconKey, React.FC<IPaSystemIconProps>> = {
  autoKnowledge: PaIconAutoKnowledge,
  personalization: PaIconPersonalization,
  sound: PaIconSound,
  notification: PaIconNotification,
  language: PaIconLanguage,
  account: PaIconAccount,
  memory: PaIconMemory,
  privacy: PaIconPrivacy,
  logout: PaIconLogout,
};

const renderMenuIcon = (key: IconKey) => {
  const Icon = MENU_ICON_COMPONENTS[key];
  return <Icon className={s.rowIconImg} />;
};

const listLink = (
  id: string,
  icon: IconKey,
  title: string,
  options?: { value?: string; valueTone?: 'secondary' },
): THojoMobileSettingsListItem => ({
  id,
  type: 'icon-link',
  title,
  icon: renderMenuIcon(icon),
  titleClassName: 'cnBodyL',
  ...(options?.value != null
    ? { value: options.value, valueTone: options.valueTone ?? 'primary' }
    : {}),
});

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'personal-center' }),
  };
}

const PERSONAL_LIST_PROPS = {
  showDividers: true,
  dividerVariant: 'card' as const,
  rowPaddingX: 'none' as const,
  rowPaddingY: 'none' as const,
};

export default function PersonalCenterPage() {
  const { t } = useTranslation('personal-center');
  const goEditProfile = useCallback(() => history?.push('/my/edit-profile'), []);

  const primaryMenuItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      listLink('autoKnowledge', 'autoKnowledge', t('rows.autoKnowledge')),
      listLink('personalization', 'personalization', t('rows.personalization')),
      listLink('sound', 'sound', t('rows.sound')),
      listLink('notification', 'notification', t('rows.notification')),
      listLink('language', 'language', t('rows.language'), {
        value: t('languageValue'),
        valueTone: 'secondary',
      }),
      listLink('account', 'account', t('rows.account')),
    ],
    [t],
  );

  const dataMenuItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [listLink('memory', 'memory', t('rows.memory')), listLink('privacy', 'privacy', t('rows.privacy'))],
    [t],
  );

  const logoutItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [listLink('logout', 'logout', t('rows.logout'))],
    [t],
  );

  return (
    <div className={s.page}>
      <header className={s.hero}>
        <img src={HERO_BG} alt="" className={s.heroBg} decoding="async" />
        <button type="button" className={s.profile} onClick={goEditProfile} aria-label={t('editProfile')}>
          <div className={s.avatarWrap}>
            <img src={AVATAR} alt="" className={s.avatar} width={80} height={80} decoding="async" />
          </div>
          <div className={s.profileText}>
            <p className={`cnHeadlineSStrong ${s.userName}`}>{t('user.name')}</p>
            <div className={s.editRow}>
              <p className={`cnBodyS ${s.editHint}`}>{t('editProfile')}</p>
              <img src="/assets/my/personal-center-chevron-right.svg" alt="" className={s.editChevron} width={12} height={12} />
            </div>
          </div>
        </button>
      </header>

      <div className={s.main}>
        {SHOW_INVITE_MARKETING_BANNER ? (
          <div className={s.invite} aria-hidden>
            <img src={INVITE_BG} alt="" className={s.inviteBg} width={362} height={40} decoding="async" />
            <div className={s.inviteInner}>
              <p className={`cnAiHeadlineXsStrong ${s.inviteText}`}>{t('invite.lead')}</p>
              <p className={`cnAiHeadlineXsStrong ${s.inviteText}`}>{t('invite.amount')}</p>
            </div>
          </div>
          ) : null}
        <HojoMobileCard maxWidth="full" as="section" className={s.surfaceCard} aria-label={t('a11y.storageSection')}>
          <div className={s.storageTop}>
            <div className={s.storageLeft}>
              <div className={s.storageIconSq}>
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
                <p className={`cnHeadlineXsStrong ${s.storageTitle}`}>{t('storage.title')}</p>
                <p className={`cnBodyMTight ${s.storageMeta}`}>{t('storage.files')}</p>
              </div>
            </div>
            <div className={s.storageLink}>
              <p className={`cnAiHeadlineXxs ${s.storageView}`}>{t('storage.view')}</p>
              <PaIconChevronRight size={12} className={s.chevron} />
            </div>
          </div>
          <div className={s.storageBottom}>
            <div className={s.storageStatRow}>
              <div className={s.pctBlock}>
                <p className={`cnHeadlineMStrong ${s.pct}`}>{t('storage.pctUsed')}</p>
                <p className={`cnBodyMTight ${s.usedLabel}`}>{t('storage.used')}</p>
              </div>
              <div className={s.capacity}>
                <p className={`cnBodyMTight ${s.capacityUsed}`}>{t('storage.detailUsed')}</p>
                <p className={`cnBodyMTight ${s.capacityTotal}`}>{t('storage.detailTotal')}</p>
              </div>
            </div>
            <div className={s.progress}>
              <div className={s.progressTrack} />
              <div className={s.progressFill} />
            </div>
          </div>
        </HojoMobileCard>

        <HojoMobileCard maxWidth="full" as="section" className={`${s.surfaceCard} ${s.cardLoose}`}>
          <HojoMobileSettingsList
            {...PERSONAL_LIST_PROPS}
            items={primaryMenuItems}
            rowClassName={s.personalMenuRow}
          />
        </HojoMobileCard>

        <HojoMobileCard maxWidth="full" as="section" className={`${s.surfaceCard} ${s.cardLoose}`}>
          <HojoMobileSettingsList {...PERSONAL_LIST_PROPS} items={dataMenuItems} rowClassName={s.personalMenuRow} />
        </HojoMobileCard>

        <HojoMobileCard maxWidth="full" as="section" className={`${s.surfaceCard} ${s.cardLoose}`}>
          <HojoMobileSettingsList {...PERSONAL_LIST_PROPS} items={logoutItems} rowClassName={s.personalMenuRow} />
        </HojoMobileCard>

        <footer className={s.footer}>
          <img src={getPaIconAssetSrc(FOOTER_MARK)} alt="" className={s.footerMark} width={20} height={20} decoding="async" />
          <p className={`cnAiHeadlineXxs ${s.version}`}>{t('footerVersion')}</p>
        </footer>
      </div>
    </div>
  );
}

import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import { PaIconCameraFilled } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

/**
 * 与个人中心同一占位头像。Figma Dev 导出的 edit-profile 位图把「内圈玻璃/高光」装饰层栅格进 PNG，
 * 视觉上像多一层圆；勿用该导出。若必须从稿重切：只导出底层 Image/Mask，勿含效果装饰层。
 */
const AVATAR = '/assets/my/personal-center-avatar.png';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'edit-profile' }),
  };
}

export default function EditProfilePage() {
  const { t } = useTranslation('edit-profile');

  const handleBack = useCallback(() => goBackOrHome(), []);

  const rows = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'name',
        type: 'link',
        title: t('fields.name'),
        description: t('fields.nameHint'),
        value: t('placeholders.displayName'),
        valueTone: 'secondary',
        onClick: () => {},
      },
      {
        id: 'gender',
        type: 'link',
        title: t('fields.gender'),
        description: t('fields.genderHint'),
        value: t('placeholders.genderUnset'),
        valueTone: 'secondary',
        onClick: () => {},
      },
      {
        id: 'birthday',
        type: 'link',
        title: t('fields.birthday'),
        description: t('fields.birthdayHint'),
        value: t('placeholders.birthday'),
        valueTone: 'secondary',
        onClick: () => {},
      },
    ],
    [t],
  );

  return (
    <div className={s.page}>
      <MobileSettingsTopBar title={t('pageTitle')} onBack={handleBack} backAriaLabel={t('a11y.back')} />
      <div className={s.scroll}>
        <div className={s.avatarSection}>
          <div className={s.avatarWrap}>
            <img src={AVATAR} alt="" className={s.avatarImg} decoding="async" />
          </div>
          <button type="button" className={s.changeBtn} onClick={() => {}} aria-label={t('a11y.changeAvatar')}>
            <span className={s.changeIcon} aria-hidden>
              <PaIconCameraFilled size={12} className={s.changeIconSvg} />
            </span>
            <span className={`cnBodyXs ${s.changeLabel}`}>{t('changeAvatar')}</span>
          </button>
        </div>

        <div className={s.formList}>
          <HojoMobileSettingsList
            className={s.form}
            items={rows}
            showDividers={false}
            rowPaddingX="none"
            rowClassName={s.formRow}
          />
        </div>
      </div>
    </div>
  );
}

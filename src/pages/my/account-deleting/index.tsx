import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import HojoButton from '@/components/ui/HojoButton';
import { ACCOUNT_DATA_ASSETS } from '@/pages/my/account-data-shared/assets';
import { GoldEnvelopeIllustration } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('accountDeleting.headline', { ns: 'account-data' }),
  };
}

export default function AccountDeletingPage() {
  const { t } = useTranslation('account-data');

  const handleRelogin = useCallback(() => {
    goBackOrHome();
  }, []);

  return (
    <div className={s.container}>
      <div className={s.decorBottom} aria-hidden>
        <img
          src={ACCOUNT_DATA_ASSETS.accountFlowDecoBottom}
          alt=""
          className={s.decorBottomImg}
          width={402}
          height={402}
          decoding="async"
        />
      </div>
      <div className={s.main}>
        <GoldEnvelopeIllustration />
        <h1 className={`cnHeadlineCustom ${s.headline}`}>{t('accountDeleting.headline')}</h1>
        <p className={`cnBodyS ${s.subtitle}`}>{t('accountDeleting.subtitle')}</p>
        <HojoButton variant="default" size="large" className={s.primaryBtn} onClick={handleRelogin}>
          {t('accountDeleting.relogin')}
        </HojoButton>
      </div>
    </div>
  );
}

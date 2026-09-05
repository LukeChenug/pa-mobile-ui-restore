import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { GoldEnvelopeIllustration } from '@/components/ui/pa-icons';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import { ACCOUNT_DATA_ASSETS } from '@/pages/my/account-data-shared/assets';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('exportDone.pageTitle', { ns: 'account-data' }),
  };
}

export default function ExportDataDonePage() {
  const { t } = useTranslation('account-data');

  const handleBack = useCallback(() => goBackOrHome(), []);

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
      <MobileSettingsTopBar
        title={t('exportDone.pageTitle')}
        onBack={handleBack}
        backAriaLabel={t('exportDone.a11y.back')}
      />
      <div className={s.main}>
        <GoldEnvelopeIllustration />
        <h1 className={`cnHeadlineCustom ${s.headline}`}>{t('exportDone.headline')}</h1>
        <p className={`cnBodyS ${s.subtitle}`}>{t('exportDone.subtitle')}</p>
      </div>
    </div>
  );
}

import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { message } from 'antd';
import { history } from 'ice';
import HojoButton from '@/components/ui/HojoButton';
import MobileSettingsTopBar from '@/components/feature/MobileSettingsTopBar';
import { ACCOUNT_DATA_ASSETS } from '@/pages/my/account-data-shared/assets';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: i18n.t('exportEmail.pageTitle', { ns: 'account-data' }),
  };
}

export default function ExportDataEmailPage() {
  const { t } = useTranslation('account-data');
  const [email, setEmail] = useState('');

  const handleBack = useCallback(() => goBackOrHome(), []);

  const handleExport = useCallback(() => {
    const trimmed = email.trim();
    if (!trimmed) {
      message.warning(t('exportEmail.emailRequired'));
      return;
    }
    history?.push('/my/export-data-done');
  }, [email, t]);

  return (
    <div className={s.page}>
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
        title={t('exportEmail.pageTitle')}
        onBack={handleBack}
        backAriaLabel={t('exportEmail.a11y.back')}
      />
      <div className={s.body}>
        <div className={s.field}>
          <label className={s.srOnly} htmlFor="export-data-email-input">
            {t('exportEmail.emailPlaceholder')}
          </label>
          <input
            id="export-data-email-input"
            type="email"
            name="email"
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('exportEmail.emailPlaceholder')}
            className={`cnHeadlineMs ${s.input}`}
          />
          <img
            src={ACCOUNT_DATA_ASSETS.exportEmailInputLine}
            alt=""
            className={s.inputLine}
            width={322}
            height={2}
            decoding="async"
          />
        </div>
        <HojoButton variant="muted" size="xlarge" block className={s.exportBtn} onClick={handleExport}>
          {t('exportEmail.exportBtn')}
        </HojoButton>
        <p className={`cnBodyS ${s.hint}`}>{t('exportEmail.exportHint')}</p>
      </div>
    </div>
  );
}

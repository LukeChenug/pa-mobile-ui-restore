import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input, message } from 'antd';
import HojoButton from '@/components/ui/HojoButton';
import { history } from 'ice';
import { ACCOUNT_DATA_ASSETS } from '@/pages/my/account-data-shared/assets';
import DeleteAccountHeader from './DeleteAccountHeader';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import s from './index.module.less';

const DELETE_PHRASE = 'Delete my account';

export function pageConfig() {
  return {
    title: i18n.t('deleteAccount.pageTitle', { ns: 'account-data' }),
  };
}

export default function DeleteAccountPage() {
  const { t } = useTranslation('account-data');
  const [value, setValue] = useState('');

  const handleBack = useCallback(() => goBackOrHome(), []);

  const handleSubmit = useCallback(() => {
    if (value.trim() !== DELETE_PHRASE) {
      message.warning(t('deleteAccount.phraseMismatch'));
      return;
    }
    history?.push('/my/account-deleting');
  }, [value, t]);

  const openExport = useCallback(() => {
    history?.push('/my/export-data-email');
  }, []);

  return (
    <div className={s.container}>
      <div className={s.decorBottom} aria-hidden>
        <img
          src={ACCOUNT_DATA_ASSETS.deleteAccountDecoBottom}
          alt=""
          className={s.decorBottomImg}
          width={402}
          height={402}
          decoding="async"
        />
      </div>
      <DeleteAccountHeader title={t('deleteAccount.pageTitle')} backAriaLabel={t('deleteAccount.a11y.back')} onBack={handleBack} />
      <div className={s.scroll}>
        <div className={s.inner}>
          <div className={s.centeredForm}>
            <p className={`cnHeadlineMsStrong ${s.instruction}`}>
              {t('deleteAccount.instructionBefore')}
              <span className={s.phrase}>{t('deleteAccount.phrase')}</span>
              {t('deleteAccount.instructionAfter')}
            </p>
            <div className={s.field}>
              <Input
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={t('deleteAccount.inputPlaceholder')}
                variant="borderless"
                className={`cnHeadlineMs ${s.input}`}
                autoComplete="off"
              />
              <img
                src={ACCOUNT_DATA_ASSETS.deleteAccountInputLine}
                alt=""
                className={s.inputLine}
                width={322}
                height={2}
                decoding="async"
              />
            </div>
            <div className={s.btnWrap}>
              <HojoButton variant="default" size="large" className={s.primaryBtn} onClick={handleSubmit}>
                {t('deleteAccount.submit')}
              </HojoButton>
            </div>
          </div>
          <div className={`cnBodyS ${s.disclaimer}`}>
            <p>{t('deleteAccount.disclaimer.irreversible')}</p>
            <p className={s.disclaimerGap}>{t('deleteAccount.disclaimer.onceTitle')}</p>
            <ul className={s.list}>
              <li>{t('deleteAccount.disclaimer.b1')}</li>
              <li>{t('deleteAccount.disclaimer.b2')}</li>
              <li>{t('deleteAccount.disclaimer.b3')}</li>
            </ul>
            <p className={s.disclaimerGap}>{t('deleteAccount.disclaimer.otherTitle')}</p>
            <ul className={s.list}>
              <li>{t('deleteAccount.disclaimer.o1')}</li>
              <li>{t('deleteAccount.disclaimer.o2')}</li>
            </ul>
            <p className={s.disclaimerGap}>
              {t('deleteAccount.disclaimer.exportLead')}{' '}
              <button type="button" className={s.link} onClick={openExport}>
                {t('exportEmail.pageTitle')}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

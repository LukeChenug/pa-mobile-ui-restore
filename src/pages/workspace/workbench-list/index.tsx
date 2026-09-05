import React from 'react';
import { useTranslation } from 'react-i18next';
import HojoHeader from '@/components/ui/HojoHeader';
import i18n from '@/i18n/i18next-config';
import headerS from '../shared/mobile-header.module.less';
import s from './index.module.less';

const ICON_CLOSE = '/assets/workspace/mobile/header-close-icon.svg';
const ICON_ADD = '/assets/workspace/mobile/header-add-attachment-icon.svg';

const LIST_ITEM_KEYS = ['workbenchListItem1Title', 'workbenchListItem2Title', 'workbenchListItem3Title'] as const;

export function pageConfig() {
  return {
    title: i18n.t('workbenchListPageTitle', { ns: 'workspace' }),
  };
}

export default function WorkbenchListPage() {
  const { t } = useTranslation('workspace');

  return (
    <div className={s.page} data-theme="light" aria-label={t('workbenchListAria')}>
      <HojoHeader
        className={headerS.header}
        title={t('workbenchNewHeaderTitle')}
        backgroundColor="var(--background)"
        backContent={
          <img src={ICON_CLOSE} alt="" className={headerS.headerCloseIcon} aria-hidden />
        }
        rightContent={
          <button type="button" className={headerS.headerIconBtn} aria-label={t('addNewProjectAria')}>
            <img src={ICON_ADD} alt="" className={headerS.headerAddIcon} aria-hidden />
          </button>
        }
      />

      <main className={s.content}>
        <ul className={s.list} aria-label={t('workbenchListSectionAria')}>
          {LIST_ITEM_KEYS.map((key) => (
            <li key={key} className={s.card}>
              <h2 className={`cnHeadlineMsStrong ${s.cardTitle}`}>{t(key)}</h2>
              <p className={`cnBodyMTight ${s.cardMeta}`}>{t('workbenchListItemMeta')}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

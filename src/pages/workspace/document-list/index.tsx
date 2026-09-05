import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import HojoHeader from '@/components/ui/HojoHeader';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import headerS from '../shared/mobile-header.module.less';
import s from './index.module.less';

const ICON_CLOSE = '/assets/workspace/mobile/header-close-icon.svg';
const ICON_BASE = '/assets/pa/icon/system';

type TTabKey = 'chat' | 'document';
type TDocType = 'md' | 'word' | 'pdf';

type TDocumentItem = {
  key: string;
  type: TDocType;
};

const DOC_FILE_ICONS: Record<TDocType, string> = {
  md: `${ICON_BASE}/system-file-pdf.svg`,
  word: `${ICON_BASE}/system-file-word.svg`,
  pdf: `${ICON_BASE}/system-file.svg`,
};

const FINAL_OUTPUT_ITEMS: TDocumentItem[] = [
  { key: 'documentListItem1', type: 'md' },
  { key: 'documentListItem2', type: 'word' },
  { key: 'documentListItem3', type: 'pdf' },
];

const PROCESS_OUTPUT_ITEMS: TDocumentItem[] = [
  { key: 'documentListItem1', type: 'md' },
  { key: 'documentListItem2', type: 'word' },
  { key: 'documentListItem3', type: 'pdf' },
];

export function pageConfig() {
  return {
    title: i18n.t('documentListPageTitle', { ns: 'workspace' }),
  };
}

function DocumentRow({ title, type }: { title: string; type: TDocType }) {
  return (
    <li className={s.docRow}>
      <div className={s.docRowMain}>
        <HojoRemoteSvgIcon
          url={DOC_FILE_ICONS[type]}
          color="var(--icon-primary)"
          style={{ fontSize: 20 }}
        />
        <p className={`cnBodyMTight ${s.docTitle}`}>{title}</p>
      </div>
    </li>
  );
}

function DocumentSection({
  title,
  ariaLabel,
  items,
  t,
}: {
  title: string;
  ariaLabel: string;
  items: TDocumentItem[];
  t: (key: string) => string;
}) {
  return (
    <section className={s.section} aria-label={ariaLabel}>
      <h2 className={`cnHeadlineMsStrong ${s.sectionTitle}`}>{title}</h2>
      <ul className={s.docList}>
        {items.map((item) => (
          <DocumentRow key={item.key} title={t(item.key)} type={item.type} />
        ))}
      </ul>
    </section>
  );
}

export default function DocumentListPage() {
  const { t } = useTranslation('workspace');
  const [activeTab, setActiveTab] = useState<TTabKey>('document');

  return (
    <div className={s.page} data-theme="light" aria-label={t('documentListAria')}>
      <HojoHeader
        className={headerS.header}
        title={t('documentListHeaderTitle')}
        backgroundColor="var(--background)"
        backContent={
          <img src={ICON_CLOSE} alt="" className={headerS.headerCloseIcon} aria-hidden />
        }
      />

      <main className={s.body}>
        <div className={s.tabBar} role="tablist" aria-label={t('documentListTabListAria')}>
          {(['chat', 'document'] as const).map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              role="tab"
              aria-selected={activeTab === tabKey}
              className={classNames(
                'cnBodyS',
                s.tabBtn,
                activeTab === tabKey ? s.tabBtnActive : s.tabBtnInactive,
              )}
              onClick={() => setActiveTab(tabKey)}
            >
              {t(tabKey === 'chat' ? 'tabChat' : 'tabDocument')}
            </button>
          ))}
        </div>

        <div className={s.listScroll}>
          <DocumentSection
            title={t('documentListSectionFinal')}
            ariaLabel={t('documentListSectionFinalAria')}
            items={FINAL_OUTPUT_ITEMS}
            t={t}
          />
          <DocumentSection
            title={t('documentListSectionProcess')}
            ariaLabel={t('documentListSectionProcessAria')}
            items={PROCESS_OUTPUT_ITEMS}
            t={t}
          />
        </div>
      </main>
    </div>
  );
}

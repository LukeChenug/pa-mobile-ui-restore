import React, { useCallback, useMemo, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import MeetingNav from '@/components/feature/MeetingNav';
import { PaIconChevronRight, PaIconRecommendTag, PaIconSearch } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import { goBackOrHome } from '@/pages/my/settings-shared/navigation';
import {
  MEMORY_FILTER_IDS,
  MEMORY_LIST_IDS,
  type TMemoryFilterId,
} from './memory-item-ids';
import s from './index.module.less';

type TMemoryItemCopy = {
  categoryTag: string;
  date: string;
  summary: string;
  source: string;
};

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'memory-list' }),
  };
}

const MemoryListPage: React.FC = () => {
  const { t } = useTranslation('memory-list');
  const [activeFilter, setActiveFilter] = useState<TMemoryFilterId>('all');

  const handleClose = useCallback(() => goBackOrHome(), []);

  const items = useMemo(
    () =>
      MEMORY_LIST_IDS.map((id) => {
        const copy = t(`items.${id}`, { returnObjects: true }) as TMemoryItemCopy;
        return { id, ...copy };
      }),
    [t],
  );

  return (
    <div className={s.pageRoot} data-theme="light">
      <header className={s.pageStickyHeader}>
        <MeetingNav
          onBack={handleClose}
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
        <div className={s.introRow} role="note">
          <PaIconRecommendTag size={16} className={s.introIcon} aria-hidden />
          <p className={classNames('cnBodyS', s.introText)}>{t('introTip')}</p>
        </div>

        <div className={classNames(s.contentInset, s.searchSection)}>
          <button type="button" className={s.searchBtn} aria-label={t('a11y.search')}>
            <PaIconSearch size={20} className={s.searchIcon} aria-hidden />
            <span className={classNames('cnBodyM', s.searchPlaceholder)}>{t('searchPlaceholder')}</span>
          </button>
        </div>

        <div role="tablist" aria-label={t('a11y.filterTabs')} className={s.filterSection}>
          {MEMORY_FILTER_IDS.map((filterId) => {
            const active = filterId === activeFilter;
            const showChevron = filterId !== 'all';
            return (
              <button
                key={filterId}
                type="button"
                role="tab"
                aria-selected={active}
                className={classNames(
                  s.filterChip,
                  active ? 'cnHeadlineXxsStrong' : 'cnBodyS',
                  active && s.filterChipActive,
                )}
                onClick={() => setActiveFilter(filterId)}
              >
                <span>{t(`filters.${filterId}`)}</span>
                {showChevron ? (
                  <PaIconChevronRight size={12} className={s.filterChipChevron} aria-hidden />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className={classNames(s.contentInset, s.listSection)}>
          <ul className={s.list} aria-label={t('a11y.memoryList')}>
            {items.map((item, index) => {
              const isPending = item.id === 'networkMemory';
              const isLast = index === items.length - 1;

              return (
                <li key={item.id} className={s.listItem}>
                  <div className={s.itemBlock}>
                    <div className={s.itemMetaRow}>
                      <div className={s.categoryTagGroup}>
                        <span className={classNames('cnBodyS', s.categoryTag)}>{item.categoryTag}</span>
                        {isPending ? (
                          <span className={classNames('cnBodyXs', s.pendingBadge)}>{t('pendingBadge')}</span>
                        ) : null}
                      </div>
                      <p className={classNames('cnBodyS', s.itemDate)}>{item.date}</p>
                    </div>
                    <div className={s.itemBody}>
                      <p className={classNames('cnBodyL', s.summaryText)}>{item.summary}</p>
                      <p className={classNames('cnBodyMTight', s.sourceLine)}>{item.source}</p>
                    </div>
                  </div>
                  {!isLast ? <hr className={s.itemDivider} aria-hidden /> : null}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default MemoryListPage;

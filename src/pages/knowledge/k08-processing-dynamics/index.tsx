import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import i18n from '@/i18n/i18next-config';
import styles from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';

export function pageConfig() {
  return {
    title: i18n.t('k08PageTitle', { ns: 'message-knowledge' }),
  };
}

type FilterMode = 'all' | 'processing' | 'completed' | 'failed';

type RowStatus = 'processing' | 'completed' | 'failed';

type IconKind =
  | { kind: 'ring'; centerSrc: string }
  | { kind: 'plate'; src: string }
  | { kind: 'thumb'; src: string };

interface DynRowModel {
  id: string;
  status: RowStatus;
  titleKey: string;
  metaKey: string;
  metaIsError?: boolean;
  icon: IconKind;
  showDelete?: boolean;
  showRetry?: boolean;
}

const MOCK_ROWS: DynRowModel[] = [
  {
    id: '1',
    status: 'processing',
    titleKey: 'k08RowProc1Title',
    metaKey: 'k08MetaExtracting',
    icon: { kind: 'ring', centerSrc: `${OSS}/hojo-design/hojo-pa/icons/pa-file-meeting.svg` },
    showDelete: true,
  },
  {
    id: '2',
    status: 'processing',
    titleKey: 'k08RowProc2Title',
    metaKey: 'k08MetaExtracting',
    icon: { kind: 'ring', centerSrc: `${OSS}/hojo-design/hojo-pa/icons/pa-file-translate.svg` },
    showDelete: true,
  },
  {
    id: '3',
    status: 'completed',
    titleKey: 'k08RowDone1Title',
    metaKey: 'k08RowDone1Meta',
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-meeting.svg` },
  },
  {
    id: '4',
    status: 'completed',
    titleKey: 'k08RowDone2Title',
    metaKey: 'k08RowDone2Meta',
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-translate.svg` },
  },
  {
    id: '5',
    status: 'failed',
    titleKey: 'k08RowFailedTitle',
    metaKey: 'k08RowFailedMeta',
    metaIsError: true,
    icon: { kind: 'thumb', src: `${OSS}/hojo-design/hojo-pa/knowledge/kg-background.png` },
    showRetry: true,
    showDelete: true,
  },
  {
    id: '6',
    status: 'completed',
    titleKey: 'k08RowDone3Title',
    metaKey: 'k08RowDone3Meta',
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-type-image.svg` },
  },
  {
    id: '7',
    status: 'completed',
    titleKey: 'k08RowDone4Title',
    metaKey: 'k08RowDone4Meta',
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-file-type.svg` },
  },
  {
    id: '8',
    status: 'completed',
    titleKey: 'k08RowDone5Title',
    metaKey: 'k08RowDone5Meta',
    icon: { kind: 'plate', src: `${OSS}/hojo-design/hojo-pa/icons/pa-link-type.svg` },
  },
];

const TAB_IDS: Record<FilterMode, string> = {
  all: 'k08TabAll',
  processing: 'k08TabProcessing',
  completed: 'k08TabCompleted',
  failed: 'k08TabFailed',
};

function RingWithCenterIcon({ centerSrc }: { centerSrc: string }) {
  return (
    <div className={styles.dynIconWrap} aria-hidden>
      <svg className={styles.dynIconSvg} viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
        <circle className={styles.dynRingTrack} cx="22" cy="22" r="19" />
        <circle className={styles.dynRingProgress} cx="22" cy="22" r="19" transform="rotate(-90 22 22)" />
      </svg>
      <img className={styles.dynIconCenterTask} src={centerSrc} alt="" />
    </div>
  );
}

function RowIcon({ icon }: { icon: IconKind }) {
  if (icon.kind === 'ring') {
    return <RingWithCenterIcon centerSrc={icon.centerSrc} />;
  }
  if (icon.kind === 'plate') {
    return (
      <div className={classNames(styles.dynIconWrap, styles.paTypePlate)} aria-hidden>
        <img className={styles.dynPaTypeIcon} src={icon.src} alt="" />
      </div>
    );
  }
  return (
    <div className={styles.dynIconWrap}>
      <img className={styles.dynThumb} src={icon.src} alt="" />
    </div>
  );
}

export default function KnowledgeProcessingDynamicsK08Page() {
  const { t: translate } = useTranslation('message-knowledge');
  const [filter, setFilter] = useState<FilterMode>('all');

  const onBack = useCallback(() => {
    window.history.back?.();
  }, []);

  const visibleRows = useMemo(() => {
    if (filter === 'all') return MOCK_ROWS;
    return MOCK_ROWS.filter((row) => row.status === filter);
  }, [filter]);

  const panelLabelledBy = TAB_IDS[filter];

  return (
    <div className={styles.cardContainer}>
      <HojoHeader
        title={translate('k08PageTitle')}
        backgroundColor="transparent"
        onBack={onBack}
      />

      <div className={styles.filterTabs} role="tablist" aria-label={translate('k08FilterTablistA11y')}>
        {(
            [
              ['all', 'k08FilterAll'] as const,
              ['processing', 'k08FilterProcessing'] as const,
              ['completed', 'k08FilterCompleted'] as const,
              ['failed', 'k08FilterFailed'] as const,
            ] as const
          ).map(([mode, labelKey]) => (
            <button
              key={mode}
              type="button"
              id={TAB_IDS[mode]}
              className={classNames(
                filter === mode ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                styles.filterTab,
                filter === mode && styles.filterTabActive,
              )}
              role="tab"
              aria-selected={filter === mode}
              onClick={() => setFilter(mode)}
            >
              {translate(labelKey)}
            </button>
          ))}
      </div>

      <div className={styles.scrollContent}>
        <div className={styles.dynList} role="tabpanel" aria-labelledby={panelLabelledBy}>
          {visibleRows.map((row) => (
            <article key={row.id} className={styles.dynRow} data-status={row.status}>
              <RowIcon icon={row.icon} />
              <div className={styles.dynRowMain}>
                <div className={classNames('cnHeadlineXsStrong', styles.dynRowTitle)}>{translate(row.titleKey)}</div>
                <div
                  className={classNames(
                      'cnBodyS',
                      styles.dynRowMeta,
                      row.metaIsError && styles.dynRowMetaError,
                    )}
                >
                  {translate(row.metaKey)}
                </div>
              </div>
              {row.showRetry ? (
                <div className={styles.dynActionsGroup}>
                  <button type="button" className={styles.dynRowAction} aria-label={translate('k08RetryA11y')}>
                    <span className={styles.dynActionRetry} aria-hidden />
                  </button>
                  {row.showDelete ? (
                    <button type="button" className={styles.taskDeleteBtn} aria-label={translate('k02TaskDeleteA11y')} />
                    ) : null}
                </div>
                ) : row.showDelete ? (
                  <button type="button" className={styles.taskDeleteBtn} aria-label={translate('k02TaskDeleteA11y')} />
                ) : null}
            </article>
            ))}
        </div>
      </div>
    </div>
  );
}

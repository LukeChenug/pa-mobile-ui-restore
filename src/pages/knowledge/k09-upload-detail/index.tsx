import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import i18n from '@/i18n/i18next-config';
import styles from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';
const CRISPY_ICON = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-crispy.svg`;

export function pageConfig() {
  return {
    title: i18n.t('k09PageTitle', { ns: 'message-knowledge' }),
  };
}

type FilterMode = 'all' | 'processing' | 'completed';

type RowStatus = 'processing' | 'completed';

interface DynRowModel {
  id: string;
  status: RowStatus;
  titleKey: string;
  metaKey: string;
  ringPct1?: boolean;
}

const MOCK_ROWS: DynRowModel[] = [
  {
    id: '1',
    status: 'processing',
    titleKey: 'k09RowProc1Title',
    metaKey: 'k09RowProc1Meta',
    ringPct1: true,
  },
  {
    id: '2',
    status: 'processing',
    titleKey: 'k09RowProc2Title',
    metaKey: 'k09RowProc2Meta',
  },
  {
    id: '3',
    status: 'completed',
    titleKey: 'k09RowDone1Title',
    metaKey: 'k09RowDone1Meta',
  },
  {
    id: '4',
    status: 'completed',
    titleKey: 'k09RowDone2Title',
    metaKey: 'k09RowDone2Meta',
  },
  {
    id: '5',
    status: 'completed',
    titleKey: 'k09RowDone3Title',
    metaKey: 'k09RowDone3Meta',
  },
];

const TAB_IDS: Record<FilterMode, string> = {
  all: 'k09TabAll',
  processing: 'k09TabProcessing',
  completed: 'k09TabCompleted',
};

function RingWithCenterIcon({ centerSrc, pct1 }: { centerSrc: string; pct1?: boolean }) {
  return (
    <div className={styles.dynIconWrap} aria-hidden>
      <svg className={styles.dynIconSvg} viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
        <circle className={styles.dynRingTrack} cx="22" cy="22" r="19" />
        <circle
          className={classNames(styles.dynRingProgress, pct1 && styles.dynRingProgressPct1)}
          cx="22"
          cy="22"
          r="19"
          transform="rotate(-90 22 22)"
        />
      </svg>
      <img className={styles.dynIconCenterTask} src={centerSrc} alt="" />
    </div>
  );
}

function PlateIcon({ src }: { src: string }) {
  return (
    <div className={classNames(styles.dynIconWrap, styles.paTypePlate)} aria-hidden>
      <img className={styles.dynPaTypeIcon} src={src} alt="" />
    </div>
  );
}

export default function KnowledgeUploadDetailK09Page() {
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
      <HojoHeader title={translate('k09PageTitle')} backgroundColor="transparent" onBack={onBack} />

      <div className={styles.filterTabs} role="tablist" aria-label={translate('k09FilterTablistA11y')}>
        {(
          [
            ['all', 'k09FilterAll'] as const,
            ['processing', 'k09FilterProcessing'] as const,
            ['completed', 'k09FilterCompleted'] as const,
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
              {row.status === 'processing' ? (
                <RingWithCenterIcon centerSrc={CRISPY_ICON} pct1={row.ringPct1} />
              ) : (
                <PlateIcon src={CRISPY_ICON} />
              )}
              <div className={styles.dynRowMain}>
                <div className={classNames('cnHeadlineXsStrong', styles.dynRowTitle)}>
                  {translate(row.titleKey)}
                </div>
                <div className={classNames('cnBodyS', styles.dynRowMeta)}>{translate(row.metaKey)}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import { PaIconMore } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';
const ICON_SETTING = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-setting.svg`;
const PA_ICON_MEETING = `${OSS}/hojo-design/hojo-pa/icons/pa-file-meeting.svg`;
const PA_ICON_TRANSLATE = `${OSS}/hojo-design/hojo-pa/icons/pa-file-translate.svg`;
const PA_ICON_TYPE_IMAGE = `${OSS}/hojo-design/hojo-pa/icons/pa-file-type-image.svg`;
const PA_ICON_TYPE_DOC = `${OSS}/hojo-design/hojo-pa/icons/pa-file-type.svg`;

export function pageConfig() {
  return {
    title: i18n.t('c01UploadDetailPageTitle', { ns: 'message-knowledge' }),
  };
}

type ProcessingMeta = 'progress' | 'waiting';

interface ProcessingRow {
  id: string;
  status: 'processing';
  fileNum: number;
  ring: 'default' | 'pct1';
  centerIcon: 'meeting' | 'translate';
  meta: ProcessingMeta;
}

interface FailedRow {
  id: string;
  status: 'failed';
  fileNum: number;
}

interface CompletedRow {
  id: string;
  status: 'completed';
  fileNum: number;
  iconKind: 'image' | 'doc';
}

type DynRowModel = ProcessingRow | FailedRow | CompletedRow;

const MOCK_ROWS: DynRowModel[] = [
  {
    id: 'ud-6',
    status: 'processing',
    fileNum: 6,
    ring: 'default',
    centerIcon: 'meeting',
    meta: 'progress',
  },
  {
    id: 'ud-5',
    status: 'processing',
    fileNum: 5,
    ring: 'pct1',
    centerIcon: 'translate',
    meta: 'waiting',
  },
  {
    id: 'ud-4',
    status: 'processing',
    fileNum: 4,
    ring: 'pct1',
    centerIcon: 'meeting',
    meta: 'waiting',
  },
  { id: 'ud-3', status: 'failed', fileNum: 3 },
  { id: 'ud-2', status: 'completed', fileNum: 2, iconKind: 'image' },
  { id: 'ud-1', status: 'completed', fileNum: 1, iconKind: 'doc' },
];

function centerSrc(kind: 'meeting' | 'translate'): string {
  return kind === 'meeting' ? PA_ICON_MEETING : PA_ICON_TRANSLATE;
}

function completedPlateSrc(kind: 'image' | 'doc'): string {
  return kind === 'image' ? PA_ICON_TYPE_IMAGE : PA_ICON_TYPE_DOC;
}

export default function C01UploadDetailPage() {
  const { t } = useTranslation('message-knowledge');

  const onBack = useCallback(() => {
    window.history.back?.();
  }, []);

  const headerRight = (
    <button type="button" className={s.navSettingBtn} aria-label={t('c01UploadDetailSettingsAria')}>
      <img src={ICON_SETTING} alt="" width={24} height={24} />
    </button>
  );

  return (
    <div className={s.cardContainer} data-theme="light">
      <HojoHeader
        title={t('c01UploadDetailPageTitle')}
        backgroundColor="transparent"
        onBack={onBack}
        rightContent={headerRight}
      />

      <div className={s.scrollContent}>
        <div className={s.dynList}>
          {MOCK_ROWS.map((row) => {
            if (row.status === 'processing') {
              const metaText =
                row.meta === 'progress' ? t('c01UdMetaProgress') : t('k02TaskStatusWaiting');
              return (
                <article key={row.id} className={s.dynRow} data-status="processing">
                  <div className={s.dynIconWrap} aria-hidden>
                    <svg className={s.dynRingSvg} viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg">
                      <circle className={s.dynRingTrack} cx="22" cy="22" r="19" />
                      <circle
                        className={classNames(
                          s.dynRingProgress,
                          row.ring === 'pct1' && s.dynRingProgressPct1,
                        )}
                        cx="22"
                        cy="22"
                        r="19"
                        transform="rotate(-90 22 22)"
                      />
                    </svg>
                    <img
                      className={s.dynIconCenterTask}
                      src={centerSrc(row.centerIcon)}
                      alt=""
                    />
                  </div>
                  <div className={s.dynRowMain}>
                    <div className={classNames('cnHeadlineXsStrong', s.dynRowTitle)}>
                      {t('c01UdUploadFile', { n: row.fileNum })}
                    </div>
                    <div className={classNames('cnBodyS', s.dynRowMeta)}>{metaText}</div>
                  </div>
                  <button type="button" className={s.taskDeleteBtn} aria-label={t('c01FileMgmtActionDelete')} />
                </article>
              );
            }

            if (row.status === 'failed') {
              return (
                <article key={row.id} className={s.dynRow} data-status="failed">
                  <div className={classNames(s.dynIconWrap, s.paTypePlate)} aria-hidden>
                    <img className={s.dynPaTypeIcon} src={PA_ICON_TYPE_IMAGE} alt="" />
                  </div>
                  <div className={s.dynRowMain}>
                    <div className={classNames('cnHeadlineXsStrong', s.dynRowTitle)}>
                      {t('c01UdUploadFile', { n: row.fileNum })}
                    </div>
                    <div className={classNames('cnBodyS', s.dynRowMeta, s.dynRowMetaError)}>{t('k08RowFailedMeta')}</div>
                  </div>
                  <div className={s.dynActionsGroup}>
                    <button type="button" className={s.dynRowAction} aria-label={t('k08RetryA11y')}>
                      <span className={s.dynActionRetry} aria-hidden />
                    </button>
                    <button type="button" className={s.taskDeleteBtn} aria-label={t('c01FileMgmtActionDelete')} />
                  </div>
                </article>
              );
            }

            return (
              <article key={row.id} className={s.dynRow} data-status="completed">
                <div className={classNames(s.dynIconWrap, s.paTypePlate)} aria-hidden>
                  <img className={s.dynPaTypeIcon} src={completedPlateSrc(row.iconKind)} alt="" />
                </div>
                <div className={s.dynRowMain}>
                  <div className={classNames('cnHeadlineXsStrong', s.dynRowTitle)}>
                    {t('c01UdUploadFile', { n: row.fileNum })}
                  </div>
                  <div className={classNames('cnBodyS', s.dynRowMeta)}>{t('k08RowDone3Meta')}</div>
                </div>
                <div className={s.moreWrap}>
                  <button
                    type="button"
                    className={s.moreTrigger}
                    aria-label={t('c01MoreA11y')}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                    }}
                  >
                    <PaIconMore size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_REMOVE = '/assets/workspace/desktop/file-remove-icon.svg';
const ICON_ADD = '/assets/workspace/desktop/file-add-icon.svg';
const AUDIO_FILE_GRAPHIC = '/assets/workspace/desktop/audio-file-graphic.svg';

type TRoleKey = 'roleCeo' | 'roleBusinessOwner' | 'roleProductOps';

type TAudioFileState = 'default' | 'uploading' | 'error';

type TFileCardItem = {
  id: string;
  state: TAudioFileState;
  showRemove: boolean;
};

const ROLE_GROUP_KEYS: TRoleKey[] = ['roleCeo', 'roleBusinessOwner', 'roleProductOps'];

const FILE_CARDS: TFileCardItem[] = [
  { id: 'file-1', state: 'default', showRemove: true },
  { id: 'file-2', state: 'uploading', showRemove: true },
  { id: 'file-3', state: 'error', showRemove: true },
  { id: 'file-4', state: 'default', showRemove: true },
  { id: 'file-5', state: 'default', showRemove: true },
];

export function pageConfig() {
  return {
    title: i18n.t('desktopTaskBreakdownPageTitle', { ns: 'workspace' }),
  };
}

function RoleChip({ label, disabled }: { label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      className={classNames(s.roleChip, disabled && s.roleChipDisabled)}
      aria-disabled={disabled}
      tabIndex={disabled ? -1 : 0}
    >
      <span className="cnBodyS">{label}</span>
    </button>
  );
}

function AudioFileCard({
  title,
  meta,
  state,
  removeLabel,
  showRemove,
}: {
  title: string;
  meta: string;
  state: TAudioFileState;
  removeLabel: string;
  showRemove: boolean;
}) {
  const isError = state === 'error';
  const isUploading = state === 'uploading';

  return (
    <div className={s.audioCardWrap}>
      {showRemove ? (
        <button type="button" className={s.removeBtn} aria-label={removeLabel}>
          <img src={ICON_REMOVE} alt="" className={s.removeIcon} aria-hidden />
        </button>
      ) : null}
      <article
        className={classNames(
          s.audioCard,
          isUploading && s.audioCardUploading,
          isError && s.audioCardError,
        )}
        aria-label={title}
      >
        <div className={s.audioCardBg} aria-hidden>
          {isUploading ? <div className={s.audioCardProgress} /> : null}
        </div>
        <div className={s.audioCardContent}>
          <p className={classNames('cnHeadlineXxsStrong', s.audioCardTitle, isError && s.audioCardTitleError)}>
            {title}
          </p>
          <p className={classNames('cnBodyS', s.audioCardMeta)}>{meta}</p>
          <img src={AUDIO_FILE_GRAPHIC} alt="" className={s.audioFileGraphic} aria-hidden />
        </div>
      </article>
    </div>
  );
}

export default function DesktopWorkspaceTaskBreakdownPage() {
  const { t } = useTranslation('workspace');

  return (
    <DesktopFrameworkShell className={s.pageRoot} mainClassName={s.mainPanel}>
      <div className={s.scrollContent}>
        <div className={s.cardsStack}>
          <section className={classNames(s.card, s.audienceCard)} aria-label={t('roleSectionAria')}>
            <h2 className={classNames('cnHeadlineXsStrong', s.audienceQuestion)}>{t('audienceQuestion')}</h2>
            <div className={s.roleRow}>
              <div className={s.roleGroup}>
                {ROLE_GROUP_KEYS.map((key) => (
                  <RoleChip key={key} label={t(key)} disabled={key === 'roleProductOps'} />
                ))}
              </div>
              <RoleChip label={t('roleOtherSpecify')} />
            </div>
          </section>

          <section className={classNames(s.card, s.filesCard)} aria-label={t('filesSectionAria')}>
            <div className={s.filesScroll}>
              {FILE_CARDS.map((file) => (
                <AudioFileCard
                  key={file.id}
                  title={file.state === 'error' ? t('uploadFailed') : t('audioFileTitle')}
                  meta={t('audioFileMeta')}
                  state={file.state}
                  removeLabel={t('removeFileAria')}
                  showRemove={file.showRemove}
                />
              ))}
            </div>
            <div className={s.filesFade} aria-hidden />
            <button type="button" className={s.addBtn} aria-label={t('addFileAria')}>
              <img src={ICON_ADD} alt="" className={s.addIcon} aria-hidden />
            </button>
          </section>
        </div>
      </div>
    </DesktopFrameworkShell>
  );
}

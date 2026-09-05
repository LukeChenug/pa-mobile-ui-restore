import React, { useCallback, useMemo, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoButton from '@/components/ui/HojoButton';
import HojoModal from '@/components/ui/HojoModal';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import WorkspaceComposer from '../workspace/shared/WorkspaceComposer';
import s from './index.module.less';

const ICON_CHECKED = '/assets/pa/icon/system/system-check-checked.svg';
const ICON_UNCHECKED = '/assets/pa/icon/system/system-check-unchecked.svg';
const ICON_SCHEDULE = '/assets/pa/icon/system/system-schedule.svg';
const ICON_PROCESSING = '/assets/pa/icon/system/system-processing-tip.svg';
const ICON_FILE_TRANSLATE = '/assets/pa/icon/system/system-file-translate.svg';
const ICON_PHOTO = '/assets/pa/icon/system/system-photo.svg';
const ICON_KG = '/assets/pa/icon/business/icon-pa-kg-s.svg';
const ICON_VOLUME = '/assets/pa/icon/system/system-volume-on.svg';
const ICON_CLOSE_QUOTE = '/assets/pa/icon/system/system-close-outline.svg';
const ICON_VOICE = '/assets/workspace/desktop/audio-waveform-thumb.svg';

type TFileIcon = 'schedule' | 'processing' | 'translate' | 'photo';

const FILE_ICON_MAP: Record<TFileIcon, string> = {
  schedule: ICON_SCHEDULE,
  processing: ICON_PROCESSING,
  translate: ICON_FILE_TRANSLATE,
  photo: ICON_PHOTO,
};

const FILE_ITEMS: Array<{
  id: string;
  nameKey: string;
  metaKey: string;
  icon: TFileIcon;
  defaultSelected?: boolean;
}> = [
  { id: 'file1', nameKey: 'file1Name', metaKey: 'file1Meta', icon: 'schedule', defaultSelected: true },
  { id: 'file2', nameKey: 'file2Name', metaKey: 'file2Meta', icon: 'schedule', defaultSelected: true },
  { id: 'file3', nameKey: 'file3Name', metaKey: 'file3Meta', icon: 'processing' },
  { id: 'file4', nameKey: 'file4Name', metaKey: 'file4Meta', icon: 'translate' },
  { id: 'file5', nameKey: 'file5Name', metaKey: 'file5Meta', icon: 'photo' },
  { id: 'file6', nameKey: 'file5Name', metaKey: 'file5Meta', icon: 'photo' },
  { id: 'file7', nameKey: 'file5Name', metaKey: 'file5Meta', icon: 'photo' },
  { id: 'file8', nameKey: 'file5Name', metaKey: 'file5Meta', icon: 'photo' },
];

const RESPONSE_BULLETS = [
  { titleKey: 'listNlpTitle', descKey: 'listNlpDesc' },
  { titleKey: 'listCvTitle', descKey: 'listCvDesc' },
  { titleKey: 'listSpeechTitle', descKey: 'listSpeechDesc' },
  { titleKey: 'listKgTitle', descKey: 'listKgDesc' },
] as const;

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'crspy-private-cloud-upload' }),
  };
}

export default function CrspyPrivateCloudUploadPage() {
  const { t } = useTranslation('crspy-private-cloud-upload');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;
  const [modalOpen, setModalOpen] = useState(true);
  const [quoteVisible, setQuoteVisible] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    FILE_ITEMS.forEach((item) => {
      if (item.defaultSelected) initial.add(item.id);
    });
    return initial;
  });

  const selectedCount = selectedIds.size;

  const modalMountProps = useMemo(
    () =>
      popupMount
        ? {
            fitContainer: true as const,
            getContainer: () => popupMount,
            rootClassName: s.modalRootInPreview,
          }
        : {},
    [popupMount],
  );

  const toggleFile = useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const modalFooter = useMemo(
    () => (
      <div className={s.modalFooter}>
        <span className={classNames('cnBodyMTight', s.selectedCount)}>
          {t('selectedCount', { count: selectedCount })}
        </span>
        <div className={s.modalFooterActions}>
          <HojoButton variant="white" size="large" className={s.modalFooterBtn} onClick={() => setModalOpen(false)}>
            {t('modalCancel')}
          </HojoButton>
          <HojoButton size="large" className={s.modalFooterBtn} onClick={() => setModalOpen(false)}>
            {t('modalConfirm')}
          </HojoButton>
        </div>
      </div>
    ),
    [selectedCount, t],
  );

  return (
    <div ref={setPageRootEl} className={s.pageRoot} data-theme="light">
      <DesktopFrameworkShell
        className={s.shellFill}
        mainClassName={s.mainPanel}
        mainScrollable={false}
        showProjectList
        defaultActiveNavIndex={0}
        defaultActiveHistoryIndex={2}
      >
        <div className={s.pageLayout} aria-label={t('pageAria')}>
          <section className={s.chatArea} aria-label={t('chatAreaAria')}>
            <header className={s.chatHeader}>
              <h1 className={classNames('cnHeadlineXsStrong', s.chatTitle)}>{t('chatTitle')}</h1>
              <div className={s.chatHeaderActions}>
                <button type="button" className={s.chatHeaderBtn} aria-label={t('headerActionLeftAria')}>
                  <HojoRemoteSvgIcon url={ICON_KG} style={{ fontSize: 24 }} />
                </button>
                <button type="button" className={s.chatHeaderBtn} aria-label={t('headerActionRightAria')}>
                  <HojoRemoteSvgIcon url={ICON_VOLUME} style={{ fontSize: 24 }} />
                </button>
              </div>
            </header>
            <div className={s.chatHeaderDivider} aria-hidden />

            <div className={s.chatBody}>
              <div className={s.chatColumn}>
                <div className={s.userMessages}>
                  <div className={s.voiceBubble}>
                    <span className={classNames('cnBodyL', s.voiceLabel)}>{t('userVoiceLabel')}</span>
                    <img src={ICON_VOICE} alt="" className={s.voiceWaveIcon} width={24} height={24} decoding="async" aria-hidden />
                  </div>
                  {quoteVisible ? (
                    <div className={s.quoteChip}>
                      <p className={classNames('cnBodyS', s.quoteText)}>{t('quoteSample')}</p>
                      <button
                        type="button"
                        className={s.quoteClearBtn}
                        aria-label={t('quoteClearAria')}
                        onClick={() => setQuoteVisible(false)}
                      >
                        <HojoRemoteSvgIcon url={ICON_CLOSE_QUOTE} style={{ fontSize: 12 }} />
                      </button>
                    </div>
                  ) : null}
                </div>

                <article className={s.aiMessage}>
                  <h2 className={classNames('cnHeadlineMsStrong', s.responseTitle)}>{t('responseTitle')}</h2>
                  <p className={classNames('cnBodyL', s.responseIntro)}>{t('responseIntro')}</p>
                  <ul className={s.responseList}>
                    {RESPONSE_BULLETS.map((item) => (
                      <li key={item.titleKey} className={classNames('cnBodyL', s.responseListItem)}>
                        <span className="cnHeadlineMsStrong">{t(item.titleKey)}</span>
                        {t(item.descKey)}
                      </li>
                    ))}
                  </ul>
                  <div className={s.resourceRow}>
                    <span className={s.resourceAvatar} aria-hidden />
                    <span className={classNames('cnBodyXs', s.resourceLabel)}>{t('resourceLabel')}</span>
                  </div>
                </article>
              </div>
            </div>

            <div className={s.composerDock}>
              <WorkspaceComposer
                wrapClassName={s.composerSlot}
                composerClassName={s.composerCard}
                inputRowClassName={s.composerInputRow}
                placeholder={t('composerPlaceholder')}
              />
            </div>
          </section>
        </div>
      </DesktopFrameworkShell>

      <HojoModal
        open={modalOpen}
        title={t('modalTitle')}
        footer={modalFooter}
        size="medium"
        className={s.privateCloudModal}
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        onCancel={() => setModalOpen(false)}
        closable
        destroyOnClose={false}
        {...modalMountProps}
      >
        <ul className={s.fileList} aria-label={t('modalTitle')}>
          {FILE_ITEMS.map((item, index) => {
            const isSelected = selectedIds.has(item.id);
            return (
              <li key={item.id} className={s.fileListItemWrap}>
                <button
                  type="button"
                  className={s.fileListItem}
                  aria-pressed={isSelected}
                  aria-label={t('toggleFileAria', { name: t(item.nameKey) })}
                  onClick={() => toggleFile(item.id)}
                >
                  <HojoRemoteSvgIcon
                    url={isSelected ? ICON_CHECKED : ICON_UNCHECKED}
                    style={{ fontSize: 24 }}
                    className={s.fileCheckIcon}
                  />
                  <span className={s.fileTypeIconWrap}>
                    <HojoRemoteSvgIcon url={FILE_ICON_MAP[item.icon]} style={{ fontSize: 24 }} />
                  </span>
                  <span className={s.fileCopy}>
                    <span className={classNames('cnHeadlineXsStrong', s.fileName)}>{t(item.nameKey)}</span>
                    <span className={classNames('cnBodyS', s.fileMeta)}>{t(item.metaKey)}</span>
                  </span>
                </button>
                {index < FILE_ITEMS.length - 1 ? <div className={s.fileDivider} aria-hidden /> : null}
              </li>
            );
          })}
        </ul>
      </HojoModal>
    </div>
  );
}

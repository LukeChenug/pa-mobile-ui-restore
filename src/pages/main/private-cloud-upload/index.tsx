import React, { useCallback, useMemo, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoButton from '@/components/ui/HojoButton';
import HojoPopup from '@/components/ui/HojoPopup';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import { workbenchSheetPopupContainerStyle } from '@/pages/meeting/voiceprint-popup-container-style';
import s from './index.module.less';

const BACKGROUND_IMAGE = '/assets/main/private-cloud-upload/chat-background.png';
const ICON_CHECKED = '/assets/pa/icon/system/system-check-checked.svg';
const ICON_UNCHECKED = '/assets/pa/icon/system/system-check-unchecked.svg';
const ICON_SCHEDULE = '/assets/pa/icon/system/system-schedule.svg';
const ICON_PROCESSING = '/assets/pa/icon/system/system-processing-tip.svg';
const ICON_FILE_TRANSLATE = '/assets/pa/icon/system/system-file-translate.svg';
const ICON_PHOTO = '/assets/pa/icon/system/system-photo.svg';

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

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'main-private-cloud-upload' }),
  };
}

export default function MainPrivateCloudUploadPage() {
  const { t } = useTranslation('main-private-cloud-upload');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;
  const [sheetOpen, setSheetOpen] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    FILE_ITEMS.forEach((item) => {
      if (item.defaultSelected) initial.add(item.id);
    });
    return initial;
  });

  const selectedCount = selectedIds.size;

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

  const closeSheet = useCallback(() => {
    setSheetOpen(false);
  }, []);

  const popupContainerStyle = useMemo(
    () => ({
      ...workbenchSheetPopupContainerStyle(),
      height: '92%',
      maxHeight: '92%',
    }),
    [],
  );

  return (
    <div
      ref={workbenchPopupMount ? undefined : setPageRootEl}
      className={s.pageRoot}
      data-theme="light"
      aria-label={t('pageAria')}
    >
      <img src={BACKGROUND_IMAGE} alt="" className={s.backgroundImage} decoding="async" aria-hidden />

      {popupMount ? (
        <HojoPopup
          visible={sheetOpen}
          onClose={closeSheet}
          fullWidth
          showHeader={false}
          showButton
          type="close"
          closeButtonClassName={s.closeBtnSurface}
          className={classNames(s.popupFont, s.hojoPopupBody)}
          getContainer={() => popupMount}
          containerStyle={popupContainerStyle}
          maskStyle={{ background: 'rgba(0, 0, 0, 0.51)' }}
        >
          <div className={s.sheetBody} role="dialog" aria-modal="true" aria-label={t('sheetTitle')}>
            <h2 className={classNames('cnHeadlineMsStrong', s.sheetTitle)}>{t('sheetTitle')}</h2>
            <div className={s.fileListPanel}>
              <ul className={s.fileList}>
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
            </div>

            <footer className={s.sheetFooter}>
              <span className={classNames('cnBodyMTight', s.selectedCount)}>
                {t('selectedCount', { count: selectedCount })}
              </span>
              <HojoButton size="large" className={s.confirmBtn} onClick={closeSheet}>
                {t('modalConfirm')}
              </HojoButton>
            </footer>
          </div>
        </HojoPopup>
      ) : null}
    </div>
  );
}

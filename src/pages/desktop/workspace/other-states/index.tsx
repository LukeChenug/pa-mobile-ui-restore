import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import DesktopFrameworkShell from '@/components/feature/desktop/DesktopFrameworkShell';
import HojoModal from '@/components/ui/HojoModal';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
import WorkspaceComposer from '../shared/WorkspaceComposer';
import s from './index.module.less';

const ASSET_BASE = '/assets/workspace/desktop/workbench-context';
const ICON_ADD = '/assets/pa/icon/system/system-schedule-add-attachment.svg';
const ICON_DOCUMENT = '/assets/pa/icon/illust/illust-document.svg';
const ICON_EDIT = '/assets/pa/icon/system/system-edit.svg';
const ICON_DELETE = '/assets/pa/icon/system/system-delete-filled.svg';

const DEFAULT_PROJECT_MENU_KEY = 'sidebarProject1';
const RENAME_MAX_LENGTH = 50;

type TThreadItem = {
  key: string;
  timeKey: string;
  active?: boolean;
};

type TTabKey = 'chat' | 'document' | 'task';

type TMenuPosition = {
  top: number;
  left: number;
};

type TMenuTarget =
  | { type: 'thread'; key: string }
  | { type: 'project'; key: string };

type TContextMenuItem = {
  label: string;
  icon: string;
  onClick: () => void;
};

const THREAD_ITEMS: TThreadItem[] = [
  { key: 'thread1', timeKey: 'thread1Time', active: true },
  { key: 'thread2', timeKey: 'thread2Time' },
  { key: 'thread3', timeKey: 'thread3Time' },
  { key: 'thread4', timeKey: 'thread4Time' },
  { key: 'thread5', timeKey: 'thread5Time' },
];

const TAB_KEYS: TTabKey[] = ['chat', 'document', 'task'];

const TAB_LABEL_KEYS: Record<TTabKey, 'tabChat' | 'tabDocument' | 'tabTask'> = {
  chat: 'tabChat',
  document: 'tabDocument',
  task: 'tabTask',
};

export function pageConfig() {
  return {
    title: i18n.t('desktopOtherStatesPageTitle', { ns: 'workspace' }),
  };
}

function ActionContextMenu({
  position,
  ariaLabel,
  items,
  variant = 'default',
  defaultHighlightIndex = 1,
}: {
  position: TMenuPosition;
  ariaLabel: string;
  items: TContextMenuItem[];
  variant?: 'default' | 'compact';
  defaultHighlightIndex?: number;
}) {
  const [highlightIndex, setHighlightIndex] = useState(defaultHighlightIndex);

  const highlightTop = variant === 'compact' ? 6 : highlightIndex === 0 ? 6 : 44;

  return createPortal(
    <div
      className={classNames(s.threadMenu, variant === 'compact' && s.threadMenuCompact)}
      style={{ top: position.top, left: position.left }}
      role="menu"
      aria-label={ariaLabel}
      onClick={(e) => e.stopPropagation()}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className={s.threadMenuHighlight} style={{ top: highlightTop }} aria-hidden />
      <div className={s.threadMenuList}>
        {items.map((item, index) => (
          <button
            key={item.label}
            type="button"
            role="menuitem"
            className={s.threadMenuItem}
            onMouseEnter={() => setHighlightIndex(index)}
            onClick={item.onClick}
          >
            <span className={s.threadMenuIcon}>
              <HojoRemoteSvgIcon url={item.icon} color="var(--icon-primary)" style={{ fontSize: 16 }} />
            </span>
            <span className={classNames('cnBodyMTight', s.threadMenuLabel)}>{item.label}</span>
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}

export default function DesktopWorkspaceOtherStatesPage() {
  const { t } = useTranslation('workspace');
  const { t: tCommon } = useTranslation('common');
  const { t: tDesktopLayout } = useTranslation('desktop-layout');
  const [activeTab] = useState<TTabKey>('chat');
  const [openMenu, setOpenMenu] = useState<TMenuTarget | null>({
    type: 'project',
    key: DEFAULT_PROJECT_MENU_KEY,
  });
  const [menuPosition, setMenuPosition] = useState<TMenuPosition | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteDialogTarget, setDeleteDialogTarget] = useState<TMenuTarget | null>(null);
  const [renameDialogOpen, setRenameDialogOpen] = useState(false);
  const [renameDialogTarget, setRenameDialogTarget] = useState<TMenuTarget | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const threadItemRefs = useRef<Partial<Record<string, HTMLButtonElement | null>>>({});
  const projectItemRefs = useRef<Partial<Record<string, HTMLButtonElement | null>>>({});

  const getMenuElement = useCallback((target: TMenuTarget) => {
    if (target.type === 'thread') {
      return threadItemRefs.current[target.key];
    }
    return projectItemRefs.current[target.key];
  }, []);

  const updateMenuPosition = useCallback(
    (target: TMenuTarget) => {
      const el = getMenuElement(target);
      if (!el) {
        return;
      }

      const rect = el.getBoundingClientRect();
      setMenuPosition({
        top: rect.top,
        left: rect.left + 8,
      });
    },
    [getMenuElement],
  );

  const openContextMenu = useCallback(
    (target: TMenuTarget) => {
      setOpenMenu(target);
      updateMenuPosition(target);
    },
    [updateMenuPosition],
  );

  const closeMenu = useCallback(() => {
    setOpenMenu(null);
    setMenuPosition(null);
  }, []);

  useLayoutEffect(() => {
    if (openMenu) {
      updateMenuPosition(openMenu);
    }
  }, [openMenu, updateMenuPosition]);

  useEffect(() => {
    const handleDocumentClick = () => {
      closeMenu();
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, [closeMenu]);

  const handleThreadContextMenu = (event: React.MouseEvent<HTMLButtonElement>, key: string) => {
    event.preventDefault();
    event.stopPropagation();
    openContextMenu({ type: 'thread', key });
  };

  const handleProjectContextMenu = (event: React.MouseEvent<HTMLButtonElement>, key: string) => {
    event.preventDefault();
    event.stopPropagation();
    openContextMenu({ type: 'project', key });
  };

  const getRenameInitialValue = useCallback(
    (target: Extract<TMenuTarget, { type: 'project' }>) => tDesktopLayout(target.key),
    [tDesktopLayout],
  );

  const openRenameDialog = (target: Extract<TMenuTarget, { type: 'project' }>) => {
    closeMenu();
    setRenameDialogTarget(target);
    setRenameDraft(getRenameInitialValue(target));
    setRenameDialogOpen(true);
  };

  const closeRenameDialog = () => {
    setRenameDialogOpen(false);
    setRenameDialogTarget(null);
    setRenameDraft('');
  };

  const openDeleteDialog = (target: TMenuTarget) => {
    closeMenu();
    setDeleteDialogTarget(target);
    setDeleteDialogOpen(true);
  };

  const closeDeleteDialog = () => {
    setDeleteDialogOpen(false);
    setDeleteDialogTarget(null);
  };

  const renameTrimmed = renameDraft.trim();
  const canSubmitRename = renameTrimmed.length > 0 && renameTrimmed.length <= RENAME_MAX_LENGTH;

  const isProjectDeleteDialog = deleteDialogTarget?.type === 'project';

  const threadMenuItems: TContextMenuItem[] = [
    {
      label: t('deleteThreadMenu'),
      icon: ICON_DELETE,
      onClick: () => {
        if (openMenu?.type === 'thread') {
          openDeleteDialog(openMenu);
        }
      },
    },
  ];

  const projectMenuItems: TContextMenuItem[] = [
    {
      label: t('renameProject'),
      icon: ICON_EDIT,
      onClick: () => {
        if (openMenu?.type === 'project') {
          openRenameDialog(openMenu);
        }
      },
    },
    {
      label: t('deleteProjectMenu'),
      icon: ICON_DELETE,
      onClick: () => {
        if (openMenu?.type === 'project') {
          openDeleteDialog(openMenu);
        }
      },
    },
  ];

  return (
    <DesktopFrameworkShell
      className={s.pageRoot}
      mainClassName={s.mainPanel}
      mainScrollable={false}
      defaultActiveNavIndex={1}
      defaultActiveHistoryIndex={null}
      showProjectList
      projectItemRef={(key, el) => {
        projectItemRefs.current[key] = el;
      }}
      onProjectContextMenu={handleProjectContextMenu}
    >
      <div className={s.otherStatesPage} aria-label={t('otherStatesAria')}>
        <header className={s.pageHeader}>
          <h1 className={classNames('cnHeadlineMsStrong', s.pageTitle)}>{t('workbenchContextHeaderTitle')}</h1>
        </header>

        <div className={s.tabBar} role="tablist" aria-label={t('tabListAria')}>
          {TAB_KEYS.map((tabKey) => (
            <button
              key={tabKey}
              type="button"
              role="tab"
              aria-selected={activeTab === tabKey}
              className={classNames(
                activeTab === tabKey ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                s.tabBtn,
                activeTab === tabKey ? s.tabBtnActive : s.tabBtnInactive,
              )}
            >
              {t(TAB_LABEL_KEYS[tabKey])}
            </button>
          ))}
        </div>

        <div className={s.headerDivider} aria-hidden />

        <div className={s.workspaceBody}>
          <aside className={s.threadColumn} aria-label={t('threadListAria')}>
            <button type="button" className={classNames('cnHeadlineMs', s.newThreadBtn)}>
              <span className={s.newThreadBtnIcon} aria-hidden>
                <HojoRemoteSvgIcon
                  url={ICON_ADD}
                  color="var(--icon-primary)"
                  style={{ fontSize: 16 }}
                />
              </span>
              <span>{t('newProjectChat')}</span>
            </button>

            <div className={s.threadListScroll}>
              <ul className={s.threadList}>
                {THREAD_ITEMS.map((item) => (
                  <li
                    key={item.key}
                    className={classNames(s.threadItemWrap, item.active && s.threadItemActive)}
                  >
                    <button
                      type="button"
                      className={s.threadItem}
                      aria-current={item.active ? 'true' : undefined}
                      ref={(el) => {
                        threadItemRefs.current[item.key] = el;
                      }}
                      onContextMenu={(event) => handleThreadContextMenu(event, item.key)}
                    >
                      <span className={classNames('cnBodyMTight', s.threadTitle)}>{t(item.key)}</span>
                      <span className={classNames('cnBodyS', s.threadTime)}>{t(item.timeKey)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <section className={s.mainColumn} aria-label={t('filePreviewAria')}>
            <div className={s.mainHeader}>
              <button type="button" className={classNames('cnHeadlineXsStrong', s.contextBtn)} aria-expanded={false}>
                <span>{t('contextButton')}</span>
                <img src={`${ASSET_BASE}/chevron-down.svg`} alt="" className={s.contextChevron} width={16} height={16} decoding="async" aria-hidden />
              </button>
            </div>

            <div className={s.previewArea}>
              <div className={s.filePreview}>
                <HojoRemoteSvgIcon url={ICON_DOCUMENT} className={s.filePreviewIcon} style={{ fontSize: 80 }} />
                <p className={classNames('cnHeadlineXsStrong', s.filePreviewName)}>{t('fileHomeV3Fig')}</p>
                <button type="button" className={classNames('cnHeadlineMs', s.openFileBtn)}>
                  {t('openWithDefaultApp')}
                </button>
              </div>
            </div>

            <WorkspaceComposer />
          </section>
        </div>
      </div>

      {openMenu && menuPosition ? (
        <ActionContextMenu
          position={menuPosition}
          ariaLabel={openMenu.type === 'project' ? t('projectMenuAria') : t('threadMenuAria')}
          items={openMenu.type === 'project' ? projectMenuItems : threadMenuItems}
          variant={openMenu.type === 'thread' ? 'compact' : 'default'}
          defaultHighlightIndex={openMenu.type === 'thread' ? 0 : 1}
        />
      ) : null}

      <HojoModal
        open={renameDialogOpen}
        title={t('renameProjectDialogTitle')}
        size="small"
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        cancelText={tCommon('cancel')}
        okText={t('renameProjectConfirm')}
        onCancel={closeRenameDialog}
        onOk={closeRenameDialog}
        okButtonProps={{ disabled: !canSubmitRename }}
        closable
        destroyOnClose
      >
        <input
          type="text"
          className={classNames('cnBodyM', s.renameDialogInput)}
          value={renameDraft}
          maxLength={RENAME_MAX_LENGTH}
          placeholder={t('renameProjectDialogPlaceholder')}
          onChange={(event) => setRenameDraft(event.target.value)}
          aria-label={t('renameProjectDialogPlaceholder')}
        />
      </HojoModal>

      <HojoModal
        open={deleteDialogOpen}
        title={isProjectDeleteDialog ? t('deleteProjectDialogTitle') : t('deleteThreadDialogTitle')}
        size="small"
        maskStyle={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
        cancelText={tCommon('cancel')}
        okText={isProjectDeleteDialog ? t('deleteProjectConfirm') : t('deleteThreadConfirm')}
        onCancel={closeDeleteDialog}
        onOk={closeDeleteDialog}
        closable
        destroyOnClose={false}
      >
        <p className={classNames('cnBodyL', s.deleteThreadDialogBody)}>
          {isProjectDeleteDialog ? t('deleteProjectDialogBody') : t('deleteThreadDialogBody')}
        </p>
      </HojoModal>
    </DesktopFrameworkShell>
  );
}

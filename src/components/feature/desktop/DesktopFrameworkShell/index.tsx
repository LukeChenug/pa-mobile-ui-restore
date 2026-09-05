import React, { useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import s from './index.module.less';

const ICON_BASE = '/assets/workspace/desktop/icons';

const NAV_ITEMS = [
  { key: 'navChat', icon: `${ICON_BASE}/nav-new-chat.svg`, boxSize: 20, iconWidth: 16.667, iconHeight: 16.578 },
  { key: 'navProject', icon: `${ICON_BASE}/nav-file.svg`, boxSize: 20, iconWidth: 15, iconHeight: 16.667 },
  { key: 'navMeeting', icon: `${ICON_BASE}/nav-meeting.svg`, boxSize: 20, iconWidth: 16.667, iconHeight: 14.583 },
  { key: 'navSpace', icon: `${ICON_BASE}/nav-space.svg`, boxSize: 20 },
  { key: 'navKnowledge', icon: `${ICON_BASE}/nav-knowledgebase.svg`, boxSize: 20 },
  { key: 'navCalendar', icon: `${ICON_BASE}/nav-calendar.svg`, boxSize: 20, iconWidth: 16.5, iconHeight: 16.5 },
] as const;

type THistoryStatus = 'time' | 'loading' | 'dot' | 'stop';

const HISTORY_ITEMS: Array<{ key: string; timeKey?: string; status: THistoryStatus }> = [
  { key: 'history1', timeKey: 'history1Time', status: 'time' },
  { key: 'history2', timeKey: 'history2Time', status: 'time' },
  { key: 'history3', timeKey: 'history3Time', status: 'time' },
  { key: 'history4', status: 'loading' },
  { key: 'history5', status: 'dot' },
  { key: 'history6', status: 'stop' },
];

const PROJECT_ITEMS = [
  { key: 'sidebarProject1', timeKey: 'sidebarProject1Time' },
  { key: 'sidebarProject2', timeKey: 'sidebarProject2Time' },
  { key: 'sidebarProject3', timeKey: 'sidebarProject3Time' },
] as const;

const SIDEBAR_BRAND_MARK_URL = '/assets/workspace/desktop/sidebar-brand-mark.svg';
const SIDEBAR_BRAND_TEXT_URL = '/assets/workspace/desktop/sidebar-brand-text.svg';
const USER_AVATAR_URL = '/assets/my/personal-center-avatar.png';

type TSidebarIconProps = {
  src: string;
  boxSize?: number;
  iconWidth?: number;
  iconHeight?: number;
};

function SidebarIcon({ src, boxSize = 20, iconWidth, iconHeight }: TSidebarIconProps) {
  const width = iconWidth ?? boxSize;
  const height = iconHeight ?? boxSize;

  return (
    <span className={s.sidebarIconBox} style={{ width: boxSize, height: boxSize }}>
      <img
        src={src}
        alt=""
        className={s.sidebarIconImg}
        width={width}
        height={height}
        decoding="async"
        aria-hidden
      />
    </span>
  );
}

function renderHistoryStatus(status: THistoryStatus) {
  if (status === 'loading') {
    return (
      <img
        src={`${ICON_BASE}/history-loading.svg`}
        alt=""
        className={s.historyStatusIcon}
        width={10}
        height={10}
        decoding="async"
        aria-hidden
      />
    );
  }

  if (status === 'dot') {
    return (
      <img
        src={`${ICON_BASE}/history-dot.svg`}
        alt=""
        className={s.historyStatusDotImg}
        width={5}
        height={5}
        decoding="async"
        aria-hidden
      />
    );
  }

  if (status === 'stop') {
    return (
      <img
        src={`${ICON_BASE}/history-stop.svg`}
        alt=""
        className={s.historyStatusIcon}
        width={10}
        height={10}
        decoding="async"
        aria-hidden
      />
    );
  }

  return null;
}

export interface IDesktopFrameworkShellProps {
  children: React.ReactNode;
  className?: string;
  mainClassName?: string;
  mainCardClassName?: string;
  mainScrollable?: boolean;
  defaultSidebarCollapsed?: boolean;
  defaultActiveNavIndex?: number;
  defaultActiveHistoryIndex?: number | null;
  /** Static spec: multiple nav/projects nav pills (e.g. Figma click-state frames). */
  activeNavIndices?: readonly number[];
  /** Static spec: multiple active history rows. */
  activeHistoryIndices?: readonly number[];
  showProjectList?: boolean;
  projectItemRef?: (key: string, el: HTMLButtonElement | null) => void;
  onProjectContextMenu?: (event: React.MouseEvent<HTMLButtonElement>, key: string) => void;
  rightPanel?: React.ReactNode;
  rightPanelClassName?: string;
}

type SidebarPanelProps = {
  activeNavIndex: number;
  activeNavIndices?: readonly number[];
  activeHistoryIndex: number | null;
  activeHistoryIndices?: readonly number[];
  showProjectList: boolean;
  projectItemRef?: (key: string, el: HTMLButtonElement | null) => void;
  onProjectContextMenu?: (event: React.MouseEvent<HTMLButtonElement>, key: string) => void;
  onNavSelect: (index: number) => void;
  onHistorySelect: (index: number) => void;
  onBrandClick: () => void;
  onCollapseClick: () => void;
};

function SidebarPanel({
  activeNavIndex,
  activeNavIndices,
  activeHistoryIndex,
  activeHistoryIndices,
  showProjectList,
  projectItemRef,
  onProjectContextMenu,
  onNavSelect,
  onHistorySelect,
  onBrandClick,
  onCollapseClick,
}: SidebarPanelProps) {
  const { t } = useTranslation('desktop-layout');

  const isNavActive = (index: number) =>
    activeNavIndices ? activeNavIndices.includes(index) : index === activeNavIndex;

  const isHistoryActive = (index: number) =>
    activeHistoryIndices
      ? activeHistoryIndices.includes(index)
      : activeHistoryIndex !== null && index === activeHistoryIndex;

  return (
    <>
      <div className={s.sidebarHeader}>
        <button type="button" className={s.sidebarBrand} aria-label={t('brandName')} onClick={onBrandClick}>
          <span className={s.sidebarBrandExpanded}>
            <img src={SIDEBAR_BRAND_MARK_URL} alt="" className={s.sidebarBrandMark} decoding="async" aria-hidden />
            <img src={SIDEBAR_BRAND_TEXT_URL} alt={t('brandName')} className={s.sidebarBrandText} decoding="async" />
          </span>
          <img src={SIDEBAR_BRAND_MARK_URL} alt={t('brandName')} className={s.sidebarBrandLogoCollapsed} decoding="async" />
        </button>
        <button type="button" className={s.collapseBtn} aria-label={t('collapseSidebar')} onClick={onCollapseClick}>
          <img
            src={`${ICON_BASE}/nav-collapse.svg`}
            alt=""
            className={s.collapseIcon}
            width={16}
            height={16}
            decoding="async"
            aria-hidden
          />
        </button>
      </div>

      <nav className={s.sidebarNav} aria-label={t('navChat')}>
        {NAV_ITEMS.map((item, index) => (
          <button
            key={item.key}
            type="button"
            aria-label={t(item.key)}
            aria-current={isNavActive(index) ? 'page' : undefined}
            className={classNames(s.sidebarNavItem, isNavActive(index) && s.sidebarNavItemActive, 'cnBodyM')}
            onClick={() => onNavSelect(index)}
          >
            <SidebarIcon
              src={item.icon}
              boxSize={item.boxSize}
              iconWidth={'iconWidth' in item ? item.iconWidth : undefined}
              iconHeight={'iconHeight' in item ? item.iconHeight : undefined}
            />
            <span className={s.sidebarNavLabel}>{t(item.key)}</span>
          </button>
        ))}
      </nav>

      <div className={s.projectsBlock}>
        <div className={s.projectsSection}>
          <p className={classNames(s.projectsLabel, 'cnHeadlineXxsStrong')}>{t('sectionProjects')}</p>
          <button type="button" className={s.projectsAddBtn} aria-label={t('addProjectAria')}>
            <SidebarIcon src={`${ICON_BASE}/nav-add-project-secondary.svg`} boxSize={16} iconWidth={12.952} iconHeight={13.333} />
          </button>
        </div>
        {showProjectList ? (
          <ul className={s.projectList}>
            {PROJECT_ITEMS.map((item) => (
              <li key={item.key}>
                <button
                  type="button"
                  className={s.projectItem}
                  ref={(el) => projectItemRef?.(item.key, el)}
                  onContextMenu={
                    onProjectContextMenu
                      ? (event) => onProjectContextMenu(event, item.key)
                      : undefined
                  }
                >
                  <span className={s.projectItemMain}>
                    <SidebarIcon src={`${ICON_BASE}/nav-folder.svg`} boxSize={20} iconWidth={16.667} iconHeight={15} />
                    <span className={classNames(s.projectTitle, 'cnBodyM')}>{t(item.key)}</span>
                  </span>
                  <span className={classNames(s.projectTime, 'cnBodyS')}>{t(item.timeKey)}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className={s.historySection}>
        <p className={classNames(s.historyLabel, 'cnHeadlineXxsStrong')}>{t('chatHistory')}</p>
        <ul className={s.historyList}>
          {HISTORY_ITEMS.map((item, index) => (
            <li key={item.key}>
              <button
                type="button"
                className={classNames(s.historyItem, isHistoryActive(index) && s.historyItemActive)}
                onClick={() => onHistorySelect(index)}
              >
                <span className={classNames(s.historyTitle, 'cnBodyMTight')}>{t(item.key)}</span>
                {item.status === 'time' && !isHistoryActive(index) && item.timeKey ? (
                  <span className={classNames(s.historyTime, 'cnBodyS')}>{t(item.timeKey)}</span>
                ) : null}
                {item.status !== 'time' ? renderHistoryStatus(item.status) : null}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={s.userProfile}>
        <div className={s.userProfileMain}>
          <img src={USER_AVATAR_URL} alt="" className={s.userAvatar} width={28} height={28} decoding="async" />
          <div className={s.userInfo}>
            <span className={classNames(s.userName, 'cnBodyS')}>{t('userName')}</span>
            <span className={classNames(s.userPoints, 'cnBodyXs')}>{t('userPoints')}</span>
          </div>
        </div>
        <button type="button" className={s.userGiftBtn} aria-label={t('giftAria')}>
          <SidebarIcon src={`${ICON_BASE}/nav-gift.svg`} boxSize={20} iconWidth={15.509} iconHeight={16.667} />
        </button>
      </div>
    </>
  );
}

export default function DesktopFrameworkShell({
  children,
  className,
  mainClassName,
  mainCardClassName,
  mainScrollable = false,
  defaultSidebarCollapsed = false,
  defaultActiveNavIndex = 0,
  defaultActiveHistoryIndex = 2,
  activeNavIndices,
  activeHistoryIndices,
  showProjectList = false,
  projectItemRef,
  onProjectContextMenu,
  rightPanel,
  rightPanelClassName,
}: IDesktopFrameworkShellProps) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(defaultSidebarCollapsed);
  const [activeNavIndex, setActiveNavIndex] = useState(defaultActiveNavIndex);
  const [activeHistoryIndex, setActiveHistoryIndex] = useState(defaultActiveHistoryIndex);

  const handleNavSelect = (index: number) => {
    setActiveNavIndex(index);
    setIsSidebarCollapsed(true);
  };

  const handleBrandClick = () => {
    if (isSidebarCollapsed) {
      setIsSidebarCollapsed(false);
    }
  };

  return (
    <div className={classNames(s.shell, className)} data-theme="light">
      <div className={classNames(s.appShell, rightPanel ? s.appShellWithRightPanel : null)}>
        <aside className={classNames(s.sidebarCard, isSidebarCollapsed && s.sidebarCardCollapsed)}>
          <div className={s.windowControls} aria-hidden="true">
            <span className={classNames(s.dot, s.red)} />
            <span className={classNames(s.dot, s.yellow)} />
            <span className={classNames(s.dot, s.green)} />
          </div>

          <div className={s.sidebarInner}>
            <SidebarPanel
              activeNavIndex={activeNavIndex}
              activeNavIndices={activeNavIndices}
              activeHistoryIndex={activeHistoryIndex}
              activeHistoryIndices={activeHistoryIndices}
              showProjectList={showProjectList}
              projectItemRef={projectItemRef}
              onProjectContextMenu={onProjectContextMenu}
              onNavSelect={handleNavSelect}
              onHistorySelect={setActiveHistoryIndex}
              onBrandClick={handleBrandClick}
              onCollapseClick={() => setIsSidebarCollapsed(true)}
            />
          </div>
        </aside>

        <main className={classNames(s.mainCard, mainCardClassName)}>
          <div
            className={classNames(
              s.mainInner,
              mainScrollable && s.mainScrollable,
              mainClassName,
            )}
          >
            {children}
          </div>
        </main>

        {rightPanel ? (
          <aside className={classNames(s.rightPanelCard, rightPanelClassName)}>{rightPanel}</aside>
        ) : null}
      </div>
    </div>
  );
}

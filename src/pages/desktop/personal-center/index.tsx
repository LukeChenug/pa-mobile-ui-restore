import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import { useWorkbenchPopupMount } from '@/components/feature/MobilePreview';
import HojoModal from '@/components/ui/HojoModal';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import i18n from '@/i18n/i18next-config';
// eslint-disable-next-line id-length
import s from './index.module.less';

const ICON = {
  business: '/assets/pa/icon/business',
  system: '/assets/pa/icon/system',
} as const;

const MODAL_WIDTH = 800;
const MODAL_MASK_COLOR = 'rgba(0, 0, 0, 0.51)';

type TNavId =
  | 'pointsAccount'
  | 'contacts'
  | 'editProfile'
  | 'autoKnowledge'
  | 'personalization'
  | 'sound'
  | 'notification'
  | 'language'
  | 'account'
  | 'memory'
  | 'privacy'
  | 'permissions'
  | 'feedback';

type TNavItem = {
  id: TNavId;
  icon: string;
  labelKey: `nav.${TNavId}`;
};

const NAV_ICON_ACTIVE = 'var(--icon-primary)';
const NAV_ICON_INACTIVE = 'var(--text-secondary)';

function resolveNavIconColor(isActive: boolean) {
  return isActive ? NAV_ICON_ACTIVE : NAV_ICON_INACTIVE;
}

type TNavSection = {
  id: string;
  labelKey: 'sections.personal' | 'sections.preferences' | 'sections.dataPrivacy' | 'sections.helpFeedback';
  items: TNavItem[];
};

const NAV_SECTIONS: TNavSection[] = [
  {
    id: 'personal',
    labelKey: 'sections.personal',
    items: [
      { id: 'pointsAccount', icon: `${ICON.business}/business-points.svg`, labelKey: 'nav.pointsAccount' },
      { id: 'contacts', icon: `${ICON.system}/system-contact.svg`, labelKey: 'nav.contacts' },
      { id: 'editProfile', icon: `${ICON.system}/system-edit-information.svg`, labelKey: 'nav.editProfile' },
    ],
  },
  {
    id: 'preferences',
    labelKey: 'sections.preferences',
    items: [
      { id: 'autoKnowledge', icon: `${ICON.system}/system-auto-knowledge.svg`, labelKey: 'nav.autoKnowledge' },
      { id: 'personalization', icon: `${ICON.system}/system-personalization.svg`, labelKey: 'nav.personalization' },
      { id: 'sound', icon: `${ICON.system}/system-sound-default.svg`, labelKey: 'nav.sound' },
      { id: 'notification', icon: `${ICON.system}/system-notification.svg`, labelKey: 'nav.notification' },
      { id: 'language', icon: `${ICON.system}/system-language.svg`, labelKey: 'nav.language' },
    ],
  },
  {
    id: 'dataPrivacy',
    labelKey: 'sections.dataPrivacy',
    items: [
      { id: 'account', icon: `${ICON.system}/system-account.svg`, labelKey: 'nav.account' },
      { id: 'memory', icon: `${ICON.system}/system-memory.svg`, labelKey: 'nav.memory' },
      { id: 'privacy', icon: `${ICON.system}/system-privacy.svg`, labelKey: 'nav.privacy' },
      { id: 'permissions', icon: `${ICON.system}/system-pa-permissions.svg`, labelKey: 'nav.permissions' },
    ],
  },
  {
    id: 'helpFeedback',
    labelKey: 'sections.helpFeedback',
    items: [{ id: 'feedback', icon: `${ICON.system}/system-feedback.svg`, labelKey: 'nav.feedback' }],
  },
];

const CONTACT_ROWS = [
  { id: 'manageVoice', labelKey: 'contacts.manageVoice' as const },
  { id: 'manageVoiceprint', labelKey: 'contacts.manageVoiceprint' as const },
];

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'desktop-personal-center' }),
  };
}

function SidebarNav({
  activeId,
  onSelect,
}: {
  activeId: TNavId;
  onSelect: (id: TNavId) => void;
}) {
  const { t } = useTranslation('desktop-personal-center');
  const sidebarScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = sidebarScrollRef.current;
    if (!node) return;

    const handleWheel = (event: WheelEvent) => {
      if (node.scrollHeight <= node.clientHeight) return;

      const nextScrollTop = node.scrollTop + event.deltaY;
      const maxScrollTop = node.scrollHeight - node.clientHeight;
      const clampedScrollTop = Math.max(0, Math.min(nextScrollTop, maxScrollTop));

      if (clampedScrollTop === node.scrollTop) return;

      node.scrollTop = clampedScrollTop;
      event.preventDefault();
      event.stopPropagation();
    };

    node.addEventListener('wheel', handleWheel, { passive: false });
    return () => node.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <nav className={s.sidebar} aria-label={t('a11y.sidebar')}>
      <div ref={sidebarScrollRef} className={s.sidebarScroll}>
        <div className={s.sidebarScrollInner}>
        {NAV_SECTIONS.map((section) => (
          <section key={section.id} className={s.navSection}>
            <p className={classNames('cnBodyS', s.navSectionLabel)}>{t(section.labelKey)}</p>
            <ul className={s.navList}>
              {section.items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className={classNames(s.navItem, isActive && s.navItemActive)}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => onSelect(item.id)}
                    >
                      <HojoRemoteSvgIcon
                        url={item.icon}
                        color={resolveNavIconColor(isActive)}
                        className={s.navIcon}
                        aria-hidden
                      />
                      <span className={classNames('cnBodyMTight', s.navLabel)}>{t(item.labelKey)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
        </div>
      </div>
    </nav>
  );
}

function ContactsPendingPanel({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation('desktop-personal-center');

  return (
    <>
      <header className={s.mainHeader}>
        <div className={s.mainHeaderLeft}>
          <button type="button" className={s.iconGhostBtn} aria-label={t('a11y.back')}>
            <HojoRemoteSvgIcon
              url={`${ICON.system}/system-nav-back.svg`}
              color="var(--icon-primary)"
              className={s.backIcon}
            />
          </button>
          <h1 className={classNames('cnHeadlineMsStrong', s.contactsPanelTitle)}>{t('contacts.pendingTitle')}</h1>
        </div>
        <div className={s.mainHeaderActions}>
          <button type="button" className={classNames(s.outlinePillBtn, s.uploadCardBtn)}>
            <HojoRemoteSvgIcon
              url={`${ICON.system}/system-upload-alt.svg`}
              color="var(--icon-primary)"
              className={s.uploadCardBtnIcon}
              aria-hidden
            />
            <span className={classNames('cnBodyM', s.uploadCardBtnLabel)}>{t('contacts.uploadCard')}</span>
          </button>
          <button type="button" className={s.roundIconBtn} aria-label={t('a11y.more')}>
            <HojoRemoteSvgIcon
              url={`${ICON.system}/system-more.svg`}
              color="var(--icon-primary)"
              className={s.roundIcon}
            />
          </button>
          <button type="button" className={s.roundIconBtn} aria-label={t('a11y.close')} onClick={onClose}>
            <HojoRemoteSvgIcon
              url={`${ICON.system}/system-close-outline.svg`}
              color="var(--icon-primary)"
              className={s.roundIcon}
            />
          </button>
        </div>
      </header>

      <div className={s.listSection}>
        {CONTACT_ROWS.map((row, index) => (
          <React.Fragment key={row.id}>
            {index > 0 ? <div className={s.listDivider} aria-hidden /> : null}
            <button type="button" className={s.listRow}>
              <span className={classNames('cnHeadlineMs', s.listRowLabel)}>{t(row.labelKey)}</span>
              <HojoRemoteSvgIcon
                url={`${ICON.system}/system-chevron-right.svg`}
                color="var(--text-secondary)"
                className={s.listChevron}
                aria-hidden
              />
            </button>
          </React.Fragment>
        ))}
      </div>
    </>
  );
}

function MainPanel({ activeId, onClose }: { activeId: TNavId; onClose: () => void }) {
  const { t } = useTranslation('desktop-personal-center');

  if (activeId === 'contacts') {
    return <ContactsPendingPanel onClose={onClose} />;
  }

  const activeItem = NAV_SECTIONS.flatMap((section) => section.items).find((item) => item.id === activeId);

  return (
    <header className={s.mainHeader}>
      <h1 className={classNames('cnHeadlineSStrong', s.mainTitle)}>
        {activeItem ? t(activeItem.labelKey) : t('pageTitle')}
      </h1>
    </header>
  );
}

function PersonalCenterModalBody({
  activeNav,
  onNavSelect,
  onClose,
}: {
  activeNav: TNavId;
  onNavSelect: (id: TNavId) => void;
  onClose: () => void;
}) {
  return (
    <div className={s.modalBody} data-theme="light">
      <div className={s.body}>
        <SidebarNav activeId={activeNav} onSelect={onNavSelect} />
        <main className={s.main}>
          <MainPanel activeId={activeNav} onClose={onClose} />
        </main>
      </div>
    </div>
  );
}

export default function DesktopPersonalCenterPage() {
  const { t } = useTranslation('desktop-personal-center');
  const workbenchPopupMount = useWorkbenchPopupMount();
  const [pageRootEl, setPageRootEl] = useState<HTMLDivElement | null>(null);
  const popupMount = workbenchPopupMount ?? pageRootEl;
  const [open, setOpen] = useState(true);
  const [activeNav, setActiveNav] = useState<TNavId>('contacts');

  const closeModal = useCallback(() => setOpen(false), []);
  const reopenModal = useCallback(() => setOpen(true), []);
  const handleNavSelect = useCallback((id: TNavId) => setActiveNav(id), []);

  const modalMountProps = useMemo(
    () =>
      popupMount
        ? {
            fitContainer: true as const,
            getContainer: () => popupMount,
            rootClassName: classNames(s.modalRootInPreview, s.personalCenterModalRoot),
          }
        : { rootClassName: s.personalCenterModalRoot },
    [popupMount],
  );

  const modalStyles = useMemo(
    () => ({
      body: { marginTop: 0 },
      content: { background: 'var(--background)' },
      mask: { backgroundColor: MODAL_MASK_COLOR },
    }),
    [],
  );

  return (
    <div ref={setPageRootEl} className={s.pageRoot} data-theme="light">
      {!open ? (
        <button type="button" className={classNames('cnBodyM', s.reopenBtn)} onClick={reopenModal}>
          {t('reopenModal')}
        </button>
      ) : null}

      <HojoModal
        open={open}
        width={MODAL_WIDTH}
        title={null}
        footer={null}
        closable={false}
        destroyOnClose={false}
        maskClosable
        className={s.personalCenterModal}
        maskStyle={{ backgroundColor: MODAL_MASK_COLOR }}
        styles={modalStyles}
        onCancel={closeModal}
        {...modalMountProps}
      >
        <PersonalCenterModalBody activeNav={activeNav} onNavSelect={handleNavSelect} onClose={closeModal} />
      </HojoModal>
    </div>
  );
}

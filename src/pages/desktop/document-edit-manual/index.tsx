import React, { useCallback, useState } from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import { PaIconDownloadAlt, PaIconEdit, PaIconShare } from '@/components/ui/pa-icons';
import type { IPaSystemIconProps } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const ICON_BASE = '/assets/pa/icon/system';
const OUTLINE_BTN_ICON_SIZES: Record<string, number> = {
  'system-edit': 16,
  'system-download-alt': 18,
  'system-share': 16,
};
const RAIL_LOGO = '/assets/pa/icon/business/business-logo-crspy.svg';
const RAIL_AVATAR = '/assets/desktop-calendar/rail-avatar.png';

const RAIL_ICONS = [
  'system-new-chat',
  'system-file',
  'system-research',
  'system-private-cloud',
  'system-knowledge-state',
  'system-calendar',
] as const;

const DRIVING_FACTOR_KEYS = ['factor1', 'factor2', 'factor3', 'factor4'] as const;

const HEADING_LEVELS = [
  { icon: 'system-heading-1', labelKey: 'heading1' },
  { icon: 'system-heading-2', labelKey: 'heading2' },
  { icon: 'system-heading-3', labelKey: 'heading3' },
  { icon: 'system-heading-4', labelKey: 'heading4' },
  { icon: 'system-heading-5', labelKey: 'heading5' },
] as const;

const FORMAT_TOOLBAR_ICONS = [
  'system-text',
  'system-shuffle',
  'system-unordered-list',
  'system-todo',
  '|',
  'system-bold',
  'system-italic',
  'system-underline',
  'system-strikethrough',
  'system-code',
  'system-highlight',
  '|',
  'system-align-left',
  'system-align-center',
  'system-align-right',
  '|',
  'system-insert-image',
  'system-insert-table',
] as const;

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'document-edit-manual' }),
  };
}

function IconRail() {
  return (
    <aside className={s.rail} aria-label="Navigation">
      <div className={s.windowControls} aria-hidden>
        <span className={classNames(s.dot, s.red)} />
        <span className={classNames(s.dot, s.yellow)} />
        <span className={classNames(s.dot, s.green)} />
      </div>
      <HojoRemoteSvgIcon url={RAIL_LOGO} className={s.railLogo} />
      <nav className={s.railNav}>
        {RAIL_ICONS.map((name) => (
          <span key={name} className={s.railIconWrap}>
            <HojoRemoteSvgIcon
              url={`${ICON_BASE}/${name}.svg`}
              color="var(--icon-primary)"
              className={s.railIcon}
            />
          </span>
        ))}
      </nav>
      <img src={RAIL_AVATAR} alt="" className={s.railAvatar} width={28} height={28} decoding="async" />
    </aside>
  );
}

const OUTLINE_BTN_ICONS: Record<string, React.FC<IPaSystemIconProps>> = {
  'system-edit': PaIconEdit,
  'system-download-alt': PaIconDownloadAlt,
  'system-share': PaIconShare,
};

function OutlineButton({
  icon,
  label,
  className,
}: {
  icon: string;
  label: string;
  className?: string;
}) {
  const IconComponent = OUTLINE_BTN_ICONS[icon];

  return (
    <button type="button" className={classNames(s.outlineBtn, className)}>
      {IconComponent ? (
        <IconComponent
          size={OUTLINE_BTN_ICON_SIZES[icon] ?? 16}
          className={s.outlineBtnIcon}
          style={{ color: 'var(--icon-primary)' }}
        />
      ) : (
        <HojoRemoteSvgIcon url={`${ICON_BASE}/${icon}.svg`} className={s.outlineBtnIcon} />
      )}
      <span className={classNames('cnBodyS', s.outlineBtnLabel)}>{label}</span>
    </button>
  );
}

function FormatToolbarIcon({
  icon,
  selected,
  onToggle,
}: {
  icon: string;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <span className={s.formatControlWrap}>
      {selected ? (
        <span className={classNames(s.formatControlActiveBg, s.formatControlActiveBgSingle)} aria-hidden />
      ) : null}
      <button
        type="button"
        className={s.formatIconBtn}
        aria-label={icon}
        aria-pressed={selected}
        onClick={onToggle}
      >
        <HojoRemoteSvgIcon url={`${ICON_BASE}/${icon}.svg`} className={s.formatIcon} />
      </button>
    </span>
  );
}

function HeadingMenu({ t }: { t: (key: string) => string }) {
  return (
    <div className={s.headingMenu} role="menu" aria-label={t('headingMenuAria')}>
      {HEADING_LEVELS.map(({ icon, labelKey }) => (
        <button key={labelKey} type="button" className={s.headingMenuItem} role="menuitem">
          <HojoRemoteSvgIcon
            url={`${ICON_BASE}/${icon}.svg`}
            color="var(--icon-primary)"
            className={s.headingMenuIcon}
          />
          <span className={classNames('cnBodyMTight', s.headingMenuLabel)}>{t(labelKey)}</span>
        </button>
      ))}
    </div>
  );
}

function DrivingFactorsBlock({
  title,
  factorKeys,
  t,
}: {
  title: string;
  factorKeys: readonly string[];
  t: (key: string) => string;
}) {
  return (
    <section className={s.drivingBlock}>
      <h3 className={classNames('cnHeadlineMsStrong', s.drivingTitle)}>{title}</h3>
      <ul className={classNames('cnBodyL', s.drivingList)}>
        {factorKeys.map((key) => (
          <li key={key}>{t(key)}</li>
        ))}
      </ul>
    </section>
  );
}

export default function DocumentEditManualPage() {
  const { t } = useTranslation('document-edit-manual');
  const [headingMenuOpen, setHeadingMenuOpen] = useState(true);
  const [selectedFormatIcon, setSelectedFormatIcon] = useState<string | null>(null);

  const toggleHeadingMenu = useCallback(() => {
    setHeadingMenuOpen((open) => !open);
  }, []);

  const toggleFormatIcon = useCallback((icon: string) => {
    setSelectedFormatIcon((current) => (current === icon ? null : icon));
  }, []);

  return (
    <div className={s.pageRoot} data-theme="light">
      <IconRail />
      <article className={s.documentCard}>
        <header className={s.docHeader}>
          <div className={s.docToolbar}>
            <div className={s.docToolbarLeft}>
              <button type="button" className={s.backBtn}>
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-nav-back.svg`}
                  color="var(--icon-primary)"
                  className={s.toolbarIcon}
                />
                <span className="cnHeadlineXsStrong">{t('back')}</span>
              </button>
              <span className={s.toolbarDivider} aria-hidden />
              <div className={s.historyGroup}>
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-undo-send.svg`}
                  color="var(--icon-primary)"
                  className={s.toolbarIcon}
                />
                <HojoRemoteSvgIcon
                  url={`${ICON_BASE}/system-undo-send.svg`}
                  color="var(--icon-primary)"
                  className={classNames(s.toolbarIcon, s.redoIcon)}
                />
                <span className={classNames('cnBodyS', s.updatedAt)}>{t('lastUpdated')}</span>
              </div>
            </div>
            <div className={s.docToolbarRight}>
              <OutlineButton icon="system-edit" label={t('smartEdit')} />
              <OutlineButton icon="system-download-alt" label={t('download')} />
              <OutlineButton icon="system-share" label={t('share')} />
            </div>
          </div>

          <div className={s.headerDivider} aria-hidden />

          <div className={s.formatToolbarWrap}>
            <div className={s.formatToolbar} aria-label={t('formatToolbarAria')}>
              <div className={s.formatControlWrap}>
                {headingMenuOpen ? (
                  <span className={classNames(s.formatControlActiveBg, s.formatControlActiveBgHeading)} aria-hidden />
                ) : null}
                <button
                  type="button"
                  className={s.headingControl}
                  aria-expanded={headingMenuOpen}
                  aria-haspopup="menu"
                  aria-pressed={headingMenuOpen}
                  onClick={toggleHeadingMenu}
                >
                  <HojoRemoteSvgIcon
                    url={`${ICON_BASE}/system-heading.svg`}
                    color="var(--icon-primary)"
                    className={s.formatIcon}
                  />
                  <HojoRemoteSvgIcon
                    url={`${ICON_BASE}/${headingMenuOpen ? 'system-chevron-top' : 'system-chevron-down'}.svg`}
                    color="var(--text-secondary)"
                    className={s.headingChevron}
                  />
                </button>
                {headingMenuOpen ? <HeadingMenu t={t} /> : null}
              </div>

              {FORMAT_TOOLBAR_ICONS.map((item, index) =>
                item === '|' ? (
                  <span key={`format-divider-${index}`} className={s.formatDivider} aria-hidden />
                ) : (
                  <FormatToolbarIcon
                    key={item}
                    icon={item}
                    selected={selectedFormatIcon === item}
                    onToggle={() => toggleFormatIcon(item)}
                  />
                ),
              )}
            </div>
          </div>
        </header>

        <div className={s.docBody}>
          <h1 className={classNames('cnHeadlineSStrong', s.docTitle)}>{t('docTitle')}</h1>
          <div className={s.docContent}>
            <p className={classNames('cnBodyL', s.docIntro)}>{t('docIntro')}</p>

            <section className={s.docSection}>
              <h2 className={classNames('cnHeadlineCustom', s.sectionTitle)}>{t('section1Title')}</h2>
              <p className={classNames('cnBodyL', s.sectionBody)}>{t('section1Body')}</p>
            </section>

            <DrivingFactorsBlock title={t('drivingFactorsTitle')} factorKeys={DRIVING_FACTOR_KEYS} t={t} />
            <DrivingFactorsBlock title={t('drivingFactorsTitle')} factorKeys={DRIVING_FACTOR_KEYS} t={t} />
            <DrivingFactorsBlock title={t('drivingFactorsTitle')} factorKeys={DRIVING_FACTOR_KEYS} t={t} />

            <p className={classNames('cnBodyMTight', s.dataSource)}>{t('dataSource')}</p>
          </div>
        </div>
      </article>
    </div>
  );
}

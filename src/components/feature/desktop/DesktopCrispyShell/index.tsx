import React from 'react';
import classNames from 'classnames';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import shellStyles from './index.module.less';

const SYSTEM_ICON_BASE = '/assets/pa/icon/system';
const RAIL_LOGO = '/assets/desktop-calendar/rail-logo.svg';
const RAIL_AVATAR = '/assets/desktop-calendar/rail-avatar.png';

/** 左侧导航图标（自上而下），日历为当前激活项 */
const RAIL_ICON_NAMES = [
  'system-new-chat',
  'system-file',
  'system-research',
  'system-cloud',
  'system-knowledge-state',
] as const;

export type TDesktopCrispyRailActive = 'calendar';

export interface IDesktopCrispyShellProps {
  children: React.ReactNode;
  className?: string;
  canvasClassName?: string;
  /** 是否给画布加 calendar-main 同款内边距 */
  canvasPadded?: boolean;
  /** 长页：白色画布承担纵向滚动，左侧导航保持固定 */
  canvasScrollable?: boolean;
  activeRail?: TDesktopCrispyRailActive;
}

export default function DesktopCrispyShell({
  children,
  className,
  canvasClassName,
  canvasPadded = false,
  canvasScrollable = false,
  activeRail = 'calendar',
}: IDesktopCrispyShellProps) {
  return (
    <div className={classNames(shellStyles.shell, className)} data-theme="light">
      <aside className={shellStyles.rail}>
        <img src={RAIL_LOGO} alt="" className={shellStyles.railLogo} />
        <nav className={shellStyles.railNav}>
          {RAIL_ICON_NAMES.map((name) => (
            <span key={name} className={shellStyles.railIconWrap}>
              <HojoRemoteSvgIcon
                url={`${SYSTEM_ICON_BASE}/${name}.svg`}
                color="var(--icon-primary)"
                className={shellStyles.railIcon}
              />
            </span>
          ))}
          {activeRail === 'calendar' ? (
            <span className={`${shellStyles.railIconWrap} ${shellStyles.railIconWrapActive}`}>
              <HojoRemoteSvgIcon
                url={`${SYSTEM_ICON_BASE}/system-calendar.svg`}
                color="var(--icon-primary)"
                className={shellStyles.railIcon}
              />
            </span>
          ) : null}
        </nav>
        <img src={RAIL_AVATAR} alt="" className={shellStyles.railAvatar} />
      </aside>
      <div
        className={classNames(
          shellStyles.canvas,
          canvasPadded && shellStyles.canvasPadded,
          canvasScrollable && shellStyles.canvasScrollable,
          canvasClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}

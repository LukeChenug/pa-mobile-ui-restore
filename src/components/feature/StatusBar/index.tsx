import React, { useEffect, useState } from 'react';
import s from './index.module.less';

const STATUS_CELLULAR_SRC = '/assets/global-img/pa/status-bar/status-cellular.svg';
const STATUS_WIFI_SRC = '/assets/global-img/pa/status-bar/status-wifi.svg';
const STATUS_BATTERY_SRC = '/assets/global-img/pa/status-bar/status-battery.svg';

interface IStatusBarProps {
  /**
   * 与页面底色相对：背景始终透明，仅切换时间/信号等前景。
   * - light：浅色底页面 → 深色字/图标（--text-primary）
   * - dark：深色底页面 → 浅色字/图标（--text-inverse）
   */
  theme?: 'light' | 'dark';
  hidden?: boolean;
  hideRight?: boolean;
}

const StatusBar: React.FC<IStatusBarProps> = ({
  theme = 'light',
  hidden = false,
  hideRight = false,
}) => {
  const [currentTime, setCurrentTime] = useState('9:41');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      setCurrentTime(`${hours}:${minutes.toString().padStart(2, '0')}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const paleForeground = theme === 'dark';
  const foregroundClass = paleForeground ? s.statusBarLight : s.statusBarDark;

  return (
    <div className={`${s.statusBar} ${hidden ? s.statusBarHidden : ''}`}>
      <div className={s.statusBarContent}>
        <div className={s.statusBarLeft}>
          <span className={`${s.time} ${foregroundClass}`}>{currentTime}</span>
        </div>

        <div className={`${s.statusBarRight} ${hideRight ? s.statusBarRightHidden : ''}`}>
          <span
            className={`${s.statusIcon} ${s.statusIconCellular} ${foregroundClass}`}
            style={{ maskImage: `url(${STATUS_CELLULAR_SRC})`, WebkitMaskImage: `url(${STATUS_CELLULAR_SRC})` }}
            aria-hidden
          />
          <span
            className={`${s.statusIcon} ${s.statusIconWifi} ${foregroundClass}`}
            style={{ maskImage: `url(${STATUS_WIFI_SRC})`, WebkitMaskImage: `url(${STATUS_WIFI_SRC})` }}
            aria-hidden
          />
          <span
            className={`${s.statusIcon} ${s.statusIconBattery} ${foregroundClass}`}
            style={{ maskImage: `url(${STATUS_BATTERY_SRC})`, WebkitMaskImage: `url(${STATUS_BATTERY_SRC})` }}
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
};

export default StatusBar;

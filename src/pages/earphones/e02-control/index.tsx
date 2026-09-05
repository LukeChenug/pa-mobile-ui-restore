import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'ice';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import { PaIconChevronRight } from '@/components/ui/pa-icons';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const OSS = 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com';

const HEADPHONES_IMG = `${OSS}/hojo-design/hojo-pa/devices/devices-headphones.png`;
const LOADING_ICON = `${OSS}/hojo-design/hojo-pa/icons/icon-pa-loading.svg`;

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'message-earphones' }),
  };
}

type TConnection = 'connected' | 'disconnected';

const BATTERY_CONNECTED = ['85%', '60%', '82%'] as const;
const BATTERY_DISCONNECTED = ['--', '--', '--'] as const;

export default function EarphonesControlPage() {
  const { t } = useTranslation('message-earphones');
  const [connection, setConnection] = useState<TConnection>('disconnected');
  const [connectLoading, setConnectLoading] = useState(false);
  const connectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [gameMode, setGameMode] = useState(false);
  const [dualConnection, setDualConnection] = useState(true);
  const [spatialAudio, setSpatialAudio] = useState(false);
  const [highQualityAudio, setHighQualityAudio] = useState(true);

  const connected = connection === 'connected';

  const batteryValues = useMemo(
    () => (connected ? [...BATTERY_CONNECTED] : [...BATTERY_DISCONNECTED]),
    [connected],
  );

  const clearConnectTimer = useCallback(() => {
    if (connectTimerRef.current != null) {
      clearTimeout(connectTimerRef.current);
      connectTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearConnectTimer(), [clearConnectTimer]);

  const setConnectionState = useCallback(
    (next: TConnection) => {
      clearConnectTimer();
      setConnectLoading(false);
      setConnection(next);
    },
    [clearConnectTimer],
  );

  const onToggleConnection = useCallback(() => {
    setConnectionState(connected ? 'disconnected' : 'connected');
  }, [connected, setConnectionState]);

  const onConnectNow = useCallback(() => {
    if (connectLoading) return;
    setConnectLoading(true);
    clearConnectTimer();
    connectTimerRef.current = setTimeout(() => {
      connectTimerRef.current = null;
      setConnectionState('connected');
    }, 2000);
  }, [connectLoading, clearConnectTimer, setConnectionState]);

  const toggleSwitch = useCallback(
    (setter: React.Dispatch<React.SetStateAction<boolean>>) => {
      if (!connected) return;
      setter((prev) => !prev);
    },
    [connected],
  );

  const onBack = useCallback(() => {
    window.history.back?.();
  }, []);

  const onNavNoiseMode = useCallback(() => {
    history?.push('/earphones/e03-noise-mode');
  }, []);

  const onNavEq = useCallback(() => {
    history?.push('/earphones/e04-eq');
  }, []);

  const onNavKeyCustom = useCallback(() => {
    history?.push('/earphones/e05-key-custom');
  }, []);

  return (
    <div
      className={s.root}
      data-theme="light"
      data-connection={connection}
    >
      <HojoHeader
        title={t('pageTitle')}
        backgroundColor="transparent"
        onBack={onBack}
      />

      <div className={s.scroll}>
        <main className={s.body}>
          <div className={s.hero}>
            <img src={HEADPHONES_IMG} alt="" className={s.heroImg} />
            <div>
              <h2 className={classNames('cnHeadlineSStrong', s.heroTitle)}>{t('productName')}</h2>
              <button
                type="button"
                className={s.statusToggle}
                aria-pressed={connected}
                aria-label={t('a11yConnectionToggle')}
                onClick={onToggleConnection}
              >
                <span className={s.statusDot} aria-hidden />
                <span className={classNames('cnBodyS', s.statusText)}>
                  {connected ? t('connectionConnected') : t('connectionDisconnected')}
                </span>
              </button>
            </div>
          </div>

          <div className={s.connectBlock} aria-label={t('a11yConnectBlock')}>
            <button
              type="button"
              className={classNames('cnBodyM', s.btnPrimary, s.connectBtnFull, connectLoading && s.connectBtnLoading)}
              aria-busy={connectLoading}
              onClick={onConnectNow}
            >
              <span className={s.connectBtnInner}>
                <img className={s.connectLoadingIcon} src={LOADING_ICON} alt="" width={16} height={16} aria-hidden />
                <span>{connectLoading ? t('connecting') : t('connectNow')}</span>
              </span>
            </button>
          </div>

          <div className={s.batteryRow} role="group" aria-label={t('a11yBatteryGroup')}>
            {(['left', 'case', 'right'] as const).map((key, idx) => (
              <div
                key={key}
                className={classNames(
                  s.batteryCol,
                  key === 'left' && s.batteryColLeft,
                  key === 'case' && s.batteryColCase,
                  key === 'right' && s.batteryColRight,
                )}
              >
                <span className={classNames('cnHeadlineSStrong', s.batteryPct)}>{batteryValues[idx]}</span>
                <span className={classNames('cnBodyS', s.batteryLabel)}>
                  {key === 'left' ? t('leftEar') : key === 'case' ? t('caseBattery') : t('rightEar')}
                </span>
                <div className={s.batteryIcon} aria-hidden>
                  <div className={s.batteryIconTrack}>
                    <span className={s.batteryIconFill} />
                  </div>
                  <span className={s.batteryIconCap} />
                </div>
              </div>
            ))}
          </div>

          <div className={s.settingsLists}>
            <section className={s.settingsSection} aria-labelledby="earphone-group-device">
              <h2 className={classNames('cnBodyS', s.groupHeading)} id="earphone-group-device">
                {t('deviceSettings')}
              </h2>
              <div className={s.settingsCard}>
                <button
                  type="button"
                  className={classNames(s.settingRowNav, !connected && s.settingRowNavDisabled)}
                  onClick={connected ? onNavNoiseMode : undefined}
                >
                  <span className={classNames('cnHeadlineMs', s.settingTitle)}>{t('noiseMode')}</span>
                  <span className={s.settingTrail}>
                    <span className={classNames('cnBodyS', s.settingValue)}>{t('noiseModeValue')}</span>
                    <PaIconChevronRight size={16} style={{ color: 'var(--text-secondary)' }} />
                  </span>
                </button>
                <div className={s.settingRow}>
                  <span className={classNames('cnHeadlineMs', s.settingTitle)}>{t('gameMode')}</span>
                  <button
                    type="button"
                    className={classNames(s.switchBtn, gameMode && s.switchOn, !connected && s.switchDisabled)}
                    role="switch"
                    aria-checked={gameMode}
                    aria-label={t('gameModeA11y')}
                    onClick={() => toggleSwitch(setGameMode)}
                  >
                    <span className={s.switchThumb} />
                  </button>
                </div>
                <div className={classNames(s.settingRow, s.settingRowTall)}>
                  <div className={s.settingText}>
                    <span className={classNames('cnHeadlineMs', s.settingTitle)}>{t('dualConnection')}</span>
                  </div>
                  <button
                    type="button"
                    className={classNames(s.switchBtn, dualConnection && s.switchOn, !connected && s.switchDisabled)}
                    role="switch"
                    aria-checked={dualConnection}
                    aria-label={t('dualConnectionA11y')}
                    onClick={() => toggleSwitch(setDualConnection)}
                  >
                    <span className={s.switchThumb} />
                  </button>
                </div>
                <div className={s.settingRow}>
                  <span className={classNames('cnHeadlineMs', s.settingTitle)}>{t('spatialAudio')}</span>
                  <button
                    type="button"
                    className={classNames(s.switchBtn, spatialAudio && s.switchOn, !connected && s.switchDisabled)}
                    role="switch"
                    aria-checked={spatialAudio}
                    aria-label={t('spatialAudioA11y')}
                    onClick={() => toggleSwitch(setSpatialAudio)}
                  >
                    <span className={s.switchThumb} />
                  </button>
                </div>
                <button
                  type="button"
                  className={classNames(s.settingRowNav, !connected && s.settingRowNavDisabled)}
                  onClick={connected ? onNavKeyCustom : undefined}
                >
                  <span className={classNames('cnHeadlineMs', s.settingTitle)}>{t('keyCustomPageTitle')}</span>
                  <span className={s.settingTrail}>
                    <PaIconChevronRight size={16} style={{ color: 'var(--text-secondary)' }} />
                  </span>
                </button>
              </div>
            </section>

            <section className={s.settingsSection} aria-labelledby="earphone-group-audio">
              <h2 className={classNames('cnBodyS', s.groupHeading)} id="earphone-group-audio">
                {t('audioSettings')}
              </h2>
              <div className={s.settingsCard}>
                <button
                  type="button"
                  className={classNames(s.settingRowNav, !connected && s.settingRowNavDisabled)}
                  onClick={connected ? onNavEq : undefined}
                >
                  <span className={classNames('cnHeadlineMs', s.settingTitle)}>{t('eq')}</span>
                  <span className={s.settingTrail}>
                    <span className={classNames('cnBodyS', s.settingValue)}>{t('eqValue')}</span>
                    <PaIconChevronRight size={16} style={{ color: 'var(--text-secondary)' }} />
                  </span>
                </button>
                <div className={classNames(s.settingRow, s.settingRowTall)}>
                  <div className={s.settingText}>
                    <span className={classNames('cnHeadlineMs', s.settingTitle)}>{t('highQualityAudio')}</span>
                  </div>
                  <button
                    type="button"
                    className={classNames(s.switchBtn, highQualityAudio && s.switchOn, !connected && s.switchDisabled)}
                    role="switch"
                    aria-checked={highQualityAudio}
                    aria-label={t('highQualityAudioA11y')}
                    onClick={() => toggleSwitch(setHighQualityAudio)}
                  >
                    <span className={s.switchThumb} />
                  </button>
                </div>
              </div>
            </section>

            <section className={s.settingsSection} aria-labelledby="earphone-group-maint">
              <h2 className={classNames('cnBodyS', s.groupHeading)} id="earphone-group-maint">
                {t('deviceMaintenance')}
              </h2>
              <div className={s.settingsCard}>
                <button type="button" className={s.settingRowNav}>
                  <span className={classNames('cnHeadlineMs', s.settingTitle)}>{t('ota')}</span>
                  <span className={s.settingTrail}>
                    <span className={classNames('cnBodyS', s.settingValue)}>{t('otaVersion')}</span>
                    <PaIconChevronRight size={16} style={{ color: 'var(--text-secondary)' }} />
                  </span>
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

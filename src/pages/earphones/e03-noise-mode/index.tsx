import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'ice';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import envConfig from '@/config/env';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const NOISE_MODE_KEYS = ['noiseDeep', 'noiseMedium', 'noiseLight', 'noiseTransparent', 'noiseOff'] as const;

export function pageConfig() {
  return {
    title: i18n.t('noiseModePageTitle', { ns: 'message-earphones' }),
  };
}

export default function EarphonesNoiseModePage() {
  const { t } = useTranslation('message-earphones');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const noiseCheckMaskUrl = useMemo(
    () => `${envConfig.ossUriHost}/hojo-design/hojo-pa/icons/icon-pa-selected.svg`,
    [],
  );

  const onBack = useCallback(() => {
    history?.push('/earphones/e02-control');
  }, []);

  return (
    <div
      className={s.root}
      data-theme="light"
      style={
        {
          ['--noise-check-mask-url' as string]: `url('${noiseCheckMaskUrl}')`,
        } as React.CSSProperties
      }
    >
      <HojoHeader title={t('noiseModePageTitle')} backgroundColor="transparent" onBack={onBack} />

      <main className={s.body}>
        <section className={s.noiseList} aria-label={t('noiseModeOptionsA11y')}>
          {NOISE_MODE_KEYS.map((key, index) => {
            const selected = index === selectedIndex;
            return (
              <button
                key={key}
                type="button"
                className={classNames(s.noiseItem, selected && s.noiseItemSelected)}
                aria-pressed={selected}
                onClick={() => setSelectedIndex(index)}
              >
                <span className={s.noiseItemMain}>
                  <span className={classNames('cnHeadlineMs', s.noiseItemTitle)}>{t(key)}</span>
                </span>
                <span className={s.noiseItemCheck} aria-hidden />
              </button>
            );
          })}
        </section>
      </main>
    </div>
  );
}

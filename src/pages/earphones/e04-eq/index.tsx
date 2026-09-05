import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'ice';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import envConfig from '@/config/env';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

const EQ_PRESET_KEYS = [
  'eqPresetClassic',
  'eqPresetPop',
  'eqPresetRock',
  'eqPresetJazz',
  'eqPresetHeavyBass',
  'eqPresetClear',
  'eqPresetVocal',
  'eqPresetElectronic',
] as const;

export function pageConfig() {
  return {
    title: i18n.t('eqPageTitle', { ns: 'message-earphones' }),
  };
}

export default function EarphonesEqPage() {
  const { t } = useTranslation('message-earphones');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const eqCheckMaskUrl = useMemo(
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
          ['--eq-check-mask-url' as string]: `url('${eqCheckMaskUrl}')`,
        } as React.CSSProperties
      }
    >
      <HojoHeader title={t('eqPageTitle')} backgroundColor="transparent" onBack={onBack} />

      <main className={s.body}>
        <section className={s.eqList} aria-label={t('eqPresetsA11y')}>
          {EQ_PRESET_KEYS.map((key, index) => {
            const selected = index === selectedIndex;
            return (
              <button
                key={key}
                type="button"
                className={classNames(s.eqItem, selected && s.eqItemSelected)}
                aria-pressed={selected}
                onClick={() => setSelectedIndex(index)}
              >
                <span className={s.eqItemMain}>
                  <span className={classNames('cnHeadlineMs', s.eqItemTitle)}>{t(key)}</span>
                </span>
                <span className={s.eqItemCheck} aria-hidden />
              </button>
            );
          })}
        </section>
      </main>
    </div>
  );
}

import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { history } from 'ice';
import classNames from 'classnames';
import HojoHeader from '@/components/ui/HojoHeader';
import envConfig from '@/config/env';
import i18n from '@/i18n/i18next-config';
import s from './index.module.less';

type EarSide = 'left' | 'right';

const KEY_ACTION_KEYS = [
  'keyActionPress1',
  'keyActionPress2',
  'keyActionPress3',
  'keyActionPress4',
  'keyActionPress5',
  'keyActionLongPress',
  'keyActionVeryLongPress',
] as const;

const EAR_ACTION_VALUE_KEYS: Record<EarSide, readonly string[]> = {
  left: ['keyValueNone', 'keyValuePrevTrack', 'keyValueNextTrack', 'keyValueNone', 'keyValueNone', 'keyValueVoiceAssistant', 'keyValueStartRecord'],
  right: ['keyValueNone', 'keyValueNextTrack', 'keyValuePrevTrack', 'keyValueNone', 'keyValueNone', 'keyValueVoiceAssistant', 'keyValueStartRecord'],
};

export function pageConfig() {
  return {
    title: i18n.t('keyCustomPageTitle', { ns: 'message-earphones' }),
  };
}

export default function EarphonesKeyCustomPage() {
  const { t } = useTranslation('message-earphones');
  const [activeEar, setActiveEar] = useState<EarSide>('left');

  const dropdownMaskUrl = useMemo(
    () => `${envConfig.ossUriHost}/hojo-design/hojo-pa/icons/icon-pa-swap.svg`,
    [],
  );

  const onBack = useCallback(() => {
    history?.push('/earphones/e02-control');
  }, []);

  const actionValues = EAR_ACTION_VALUE_KEYS[activeEar];

  return (
    <div
      className={s.root}
      data-theme="light"
      style={
        {
          ['--key-custom-dropdown-mask-url' as string]: `url('${dropdownMaskUrl}')`,
        } as React.CSSProperties
      }
    >
      <HojoHeader
        title={(
          <div className={s.segment} role="tablist" aria-label={t('keyCustomEarSegmentA11y')}>
            <button
              type="button"
              role="tab"
              aria-selected={activeEar === 'left'}
              className={classNames(
                activeEar === 'left' ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                s.segmentTab,
                activeEar === 'left' && s.segmentTabActive,
              )}
              onClick={() => setActiveEar('left')}
            >
              {t('leftEar')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeEar === 'right'}
              className={classNames(
                activeEar === 'right' ? 'cnHeadlineMsStrong' : 'cnHeadlineMs',
                s.segmentTab,
                activeEar === 'right' && s.segmentTabActive,
              )}
              onClick={() => setActiveEar('right')}
            >
              {t('rightEar')}
            </button>
          </div>
        )}
        titleClassName={s.headerTitle}
        backgroundColor="transparent"
        onBack={onBack}
      />

      <main className={s.body}>
        <section className={s.keyList} aria-label={t('keyCustomListA11y')}>
          {KEY_ACTION_KEYS.map((actionKey, index) => (
            <button type="button" key={actionKey} className={s.keyRow}>
              <span className={classNames('cnHeadlineMs', s.keyLabel)}>{t(actionKey)}</span>
              <span className={s.keyRight}>
                <span className={classNames('cnBodyM', s.keyValue)}>{t(actionValues[index])}</span>
                <span className={s.dropdownIcon} aria-hidden />
              </span>
            </button>
          ))}
        </section>
      </main>
    </div>
  );
}

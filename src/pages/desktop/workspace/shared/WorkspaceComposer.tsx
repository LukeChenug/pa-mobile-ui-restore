import React from 'react';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import s from './workspace-composer.module.less';

const ICON_ADD = '/assets/pa/icon/system/system-schedule-add-attachment.svg';
const ICON_MODEL = '/assets/pa/icon/system/system-input-network.svg';
const ICON_CHEVRON = '/assets/pa/icon/system/system-chevron-down.svg';
const ICON_MIC = '/assets/pa/icon/system/system-microphone.svg';
const ICON_SEND = '/assets/pa/icon/system/system-send.svg';

export default function WorkspaceComposer({
  wrapClassName,
  composerClassName,
  inputRowClassName,
  placeholder,
}: {
  wrapClassName?: string;
  composerClassName?: string;
  inputRowClassName?: string;
  placeholder?: string;
}) {
  const { t } = useTranslation('workspace');
  const placeholderText = placeholder ?? t('composerPlaceholder');

  return (
    <div className={classNames(s.composerWrap, wrapClassName)}>
      <div className={classNames(s.composer, composerClassName)}>
        <div className={classNames(s.composerInputRow, inputRowClassName)}>
          <span className={s.composerCaret} aria-hidden />
          <p className={classNames('cnHeadlineMs', s.composerPlaceholder)}>{placeholderText}</p>
        </div>
        <div className={s.composerToolbar}>
          <button type="button" className={s.composerAddBtn} aria-label={t('composerAddAria')}>
            <HojoRemoteSvgIcon
              url={ICON_ADD}
              color="var(--icon-primary)"
              className={s.iconAdd}
            />
          </button>
          <button type="button" className={s.modelPill} aria-label={t('modelSelectAria')}>
            <span className={s.modelPillMain}>
              <HojoRemoteSvgIcon
                url={ICON_MODEL}
                color="var(--text-inverse)"
                className={s.iconModel}
              />
              <span className={s.modelLabel}>{t('modelName')}</span>
            </span>
            <HojoRemoteSvgIcon
              url={ICON_CHEVRON}
              color="var(--text-inverse)"
              className={s.iconChevron}
            />
          </button>
          <div className={s.composerActions}>
            <button type="button" className={s.micBtn} aria-label={t('micAria')}>
              <HojoRemoteSvgIcon
                url={ICON_MIC}
                color="var(--icon-primary)"
                className={s.iconMic}
              />
            </button>
            <button type="button" className={s.sendBtn} aria-label={t('sendAria')} disabled>
              <HojoRemoteSvgIcon
                url={ICON_SEND}
                color="var(--text-inverse)"
                className={s.iconSend}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

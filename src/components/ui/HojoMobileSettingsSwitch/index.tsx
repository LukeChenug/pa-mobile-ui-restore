import React from 'react';
import s from './index.module.less';

export interface IHojoMobileSettingsSwitchProps {
  checked: boolean;
  disabled?: boolean;
  className?: string;
  onChange?: (checked: boolean) => void;
  /**
   * 仅展示视觉态，不承载交互（用于列表行内由父层统一处理点击）
   */
  presentationOnly?: boolean;
  ariaLabel?: string;
}

const HojoMobileSettingsSwitch: React.FC<IHojoMobileSettingsSwitchProps> = ({
  checked,
  disabled = false,
  className,
  onChange,
  presentationOnly = false,
  ariaLabel = 'switch',
}) => {
  const rootClassName = `${s.switch} ${checked ? s.switchOn : ''} ${disabled ? s.switchDisabled : ''} ${className ?? ''}`;

  if (presentationOnly) {
    return (
      <span className={rootClassName} aria-hidden>
        <span className={s.switchThumb} />
      </span>
    );
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      className={rootClassName}
      onClick={() => {
        if (disabled) return;
        onChange?.(!checked);
      }}
    >
      <span className={s.switchThumb} />
    </button>
  );
};

export default HojoMobileSettingsSwitch;

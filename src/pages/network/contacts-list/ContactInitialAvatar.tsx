import React, { useMemo } from 'react';
import classNames from 'classnames';
import {
  CONTACT_AVATAR_GRADIENT_ANGLE,
  CONTACT_AVATAR_INITIAL_COLOR,
  CONTACT_AVATAR_PALETTES,
} from './contact-avatar-palettes';
import { getContactAvatarInitial, getContactAvatarPaletteIndex } from './contact-avatar-utils';
import s from './ContactInitialAvatar.module.less';

export interface IContactInitialAvatarProps {
  name: string;
  /** 稳定标识，用于配色映射（如 contactId） */
  seed: string;
  avatarUrl?: string;
  className?: string;
}

const ContactInitialAvatar: React.FC<IContactInitialAvatarProps> = ({
  name,
  seed,
  avatarUrl,
  className,
}) => {
  const initial = useMemo(() => getContactAvatarInitial(name), [name]);

  const gradientStyle = useMemo(() => {
    const palette = CONTACT_AVATAR_PALETTES[getContactAvatarPaletteIndex(seed)];
    return {
      background: `linear-gradient(${CONTACT_AVATAR_GRADIENT_ANGLE}, ${palette.from} 0%, ${palette.to} 100%)`,
    };
  }, [seed]);

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt=""
        className={classNames(s.root, s.image, className)}
        decoding="async"
      />
    );
  }

  return (
    <span
      className={classNames(s.root, s.initial, className)}
      style={gradientStyle}
      aria-hidden
    >
      <span className={classNames('cnHeadlineMsStrong', s.letter)} style={{ color: CONTACT_AVATAR_INITIAL_COLOR }}>
        {initial}
      </span>
    </span>
  );
};

export default ContactInitialAvatar;

import { CONTACT_AVATAR_PALETTES } from './contact-avatar-palettes';
import { CONTACT_LIST_IDS } from './contact-ids';

/** 取展示用首字：中文取首字，英文取首字母大写 */
export function getContactAvatarInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return '?';
  const first = [...trimmed][0];
  if (/[a-zA-Z]/.test(first)) return first.toUpperCase();
  return first;
}

/** 按稳定 seed（如 contactId）映射到 9 套配色之一 */
export function getContactAvatarPaletteIndex(seed: string): number {
  const listIndex = (CONTACT_LIST_IDS as readonly string[]).indexOf(seed);
  if (listIndex >= 0) {
    return listIndex % CONTACT_AVATAR_PALETTES.length;
  }
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % CONTACT_AVATAR_PALETTES.length;
}

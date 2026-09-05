export type { IIconLibraryEntry } from './types';
export { PA_SYSTEM_ICON_LIBRARY_ENTRIES } from './system-entries';
export { PA_SYSTEM_TWO_TONE_ICON_LIBRARY_ENTRIES } from './system-two-tone-entries';
export { PA_BUSINESS_ICON_LIBRARY_ENTRIES } from './business-entries';
export { PA_BUSINESS_LOGO_ICON_LIBRARY_ENTRIES } from './logo-entries';
export { getIconAssetSrc } from './asset-utils';

import { PA_BUSINESS_ICON_LIBRARY_ENTRIES } from './business-entries';
import { PA_BUSINESS_LOGO_ICON_LIBRARY_ENTRIES } from './logo-entries';

/** business/ 目录下全部 SVG（业务图标 + 品牌 LOGO） */
export const PA_BUSINESS_ICON_LIBRARY_ALL_ENTRIES = [
  ...PA_BUSINESS_ICON_LIBRARY_ENTRIES,
  ...PA_BUSINESS_LOGO_ICON_LIBRARY_ENTRIES,
] as const;

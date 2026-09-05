/** 人脉列表 mock 顺序（与 Figma 1493:8392 一致） */
export const CONTACT_LIST_IDS = [
  'zhangMingyuan',
  'liManager',
  'linZong',
  'shenMs',
  'songGong',
  'liuManager',
  'sunZong',
  'wangDoctor',
] as const;

export type TContactListId = (typeof CONTACT_LIST_IDS)[number];

/** mock：有上传头像的联系人（其余走渐变 + 首字母） */
export const CONTACT_AVATAR_URLS: Partial<Record<TContactListId, string>> = {};

export const CONTACT_FILTER_IDS = ['relationship', 'interaction', 'purpose', 'city', 'status'] as const;

export type TContactFilterId = (typeof CONTACT_FILTER_IDS)[number];

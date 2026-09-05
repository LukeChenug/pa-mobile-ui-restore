import { CONTACT_LIST_IDS, type TContactListId } from '../contacts-list/contact-ids';

export const CONTACT_DETAIL_DEFAULT_ID: TContactListId = 'zhangMingyuan';

export const CONTACT_DETAIL_TAB_IDS = ['overview', 'authorization'] as const;

export type TContactDetailTabId = (typeof CONTACT_DETAIL_TAB_IDS)[number];

export const AUTH_GRANT_IDS = ['meeting', 'task', 'goal'] as const;

export type TAuthGrantId = (typeof AUTH_GRANT_IDS)[number];

export const ACCESS_LOG_IDS = ['taskAgent', 'meetingAgent', 'goalAgent'] as const;

export type TAccessLogId = (typeof ACCESS_LOG_IDS)[number];

export function parseContactDetailId(raw: string | null | undefined): TContactListId {
  if (raw && (CONTACT_LIST_IDS as readonly string[]).includes(raw)) {
    return raw as TContactListId;
  }
  return CONTACT_DETAIL_DEFAULT_ID;
}

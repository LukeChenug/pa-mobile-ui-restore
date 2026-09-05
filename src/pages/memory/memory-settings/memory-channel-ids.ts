export const MEMORY_CHANNEL_IDS = ['chat', 'knowledge', 'meeting', 'schedule', 'music'] as const;
export type TMemoryChannelId = (typeof MEMORY_CHANNEL_IDS)[number];

export const DEFAULT_MEMORY_CHANNEL_STATE: Record<TMemoryChannelId, boolean> = {
  chat: true,
  knowledge: true,
  meeting: false,
  schedule: true,
  music: true,
};

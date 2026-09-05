export const MEMORY_FILTER_IDS = ['all', 'type', 'source', 'status', 'time'] as const;
export type TMemoryFilterId = (typeof MEMORY_FILTER_IDS)[number];

export const MEMORY_LIST_IDS = [
  'backgroundKnowledge',
  'networkKnowledge',
  'goal',
  'habit',
  'dislike',
  'networkMemory',
] as const;
export type TMemoryListId = (typeof MEMORY_LIST_IDS)[number];

import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

/** 类型筛选弹窗选项（顺序与设计稿一致） */
export const C01_TYPE_FILTER_OPTION_DEFS = [
  { id: 'all', labelKey: 'c01TypeOptionAll', defaultLabel: '不限类型' },
  { id: 'doc', labelKey: 'c01TypeOptionDoc', defaultLabel: '文档' },
  { id: 'audio', labelKey: 'c01TypeOptionAudio', defaultLabel: '音频' },
  { id: 'image', labelKey: 'c01TypeOptionImage', defaultLabel: '图片' },
  { id: 'meeting', labelKey: 'c01TypeOptionMeeting', defaultLabel: '会议纪要' },
  { id: 'translate', labelKey: 'c01TypeOptionTranslate', defaultLabel: '翻译总结' },
  { id: 'deepResearch', labelKey: 'c01TypeOptionDeepResearch', defaultLabel: '深度研究' },
  { id: 'scheduleTasks', labelKey: 'c01TypeOptionScheduleTasks', defaultLabel: '日程与任务' },
  { id: 'notes', labelKey: 'c01TypeOptionNotes', defaultLabel: '笔记' },
  { id: 'link', labelKey: 'c01TypeOptionLink', defaultLabel: '链接' },
] as const;

export type C01TypeFilterOptionId = (typeof C01_TYPE_FILTER_OPTION_DEFS)[number]['id'];

/** @deprecated 使用 useC01TypeFilterOptions */
export const C01_TYPE_FILTER_OPTIONS = C01_TYPE_FILTER_OPTION_DEFS;

export function useC01TypeFilterOptions() {
  const { t, i18n } = useTranslation('message-knowledge');

  return useMemo(
    () =>
      C01_TYPE_FILTER_OPTION_DEFS.map((opt) => ({
        id: opt.id,
        label: t(opt.labelKey, { defaultValue: opt.defaultLabel }),
      })),
    [t, i18n.language],
  );
}

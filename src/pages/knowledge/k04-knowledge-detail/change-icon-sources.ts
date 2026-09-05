/**
 * 知识库详情「更换图标」弹窗内可选图标（固定 30 个 CDN 地址）。
 *
 * 设计说明见飞书《知识库类型图标》：https://k0z3fcmwg0v.feishu.cn/wiki/HG7iwTbCNiPQKzkoLBdcBu9an7b
 */
export const KNOWLEDGE_CHANGE_ICON_URLS = [
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-code.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-architecture.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-database.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-flowchart.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-terminal.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-cloud.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-pen.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-palette.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-video.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-headphones.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-book.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-gallery.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-calendar.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-checklist.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-wallet.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-heart.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-house.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-travel.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-brain.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-robot.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-sparkles.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-graph.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-message.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-search.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-scale.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-stethoscope.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-briefcase.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-microscope.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-language.png',
  'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-design/hojo-pa/icons/change-icon/icon-kg-globe.png',
] as const;

export type KnowledgeChangeIconItem = { id: number; url: string };

export function getKnowledgeChangeIconList(): KnowledgeChangeIconItem[] {
  return KNOWLEDGE_CHANGE_ICON_URLS.map((url, i) => ({
    id: i + 1,
    url,
  }));
}

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { history, Outlet, useSearchParams } from 'ice';
import { AliveScope } from 'react-activation';
import { ConfigProvider, Drawer, Select, message } from 'antd';
import {
  AimOutlined,
  ApiFilled,
  AppstoreOutlined,
  AudioFilled,
  AudioOutlined,
  BookFilled,
  CalendarFilled,
  CloudFilled,
  CommentOutlined,
  DashboardFilled,
  DesktopOutlined,
  FileTextFilled,
  FolderOpenFilled,
  GiftOutlined,
  HomeFilled,
  MenuOutlined,
  MobileFilled,
  MobileOutlined,
  PlayCircleFilled,
  SoundFilled,
  TeamOutlined,
  TranslationOutlined,
} from '@ant-design/icons';
import MobilePreview from '@/components/feature/MobilePreview';
import {
  getUiComponentMobilePreviewProps,
  getUiComponentPreviewSize,
  getUiComponentPreviewSizeSelectOptions,
  isUiComponentCategory,
  UI_COMPONENT_PREVIEW_SIZE_HINT,
  useUiComponentCenteredStage,
} from '@/workbench-preview/ui-component-policy';
import { useWorkbenchMobileViewport } from '@/hooks/useWorkbenchMobileViewport';
import { defaultLocale } from '@/i18n/i18next-config';
import { type Locale, getLocaleOnClient, setLocaleOnClient } from '@/i18n';
import { languages } from '@/i18n/language';
import envConfig from '@/config/env';
import layoutStyles from './layout.module.less';

message.config({
  top: 50,
});

/** 子应用 / 部署子路径时，与 history 一致，保证新窗口预览能打开正确页面 */
function getWorkbenchPathPrefix(): string {
  const { basename } = envConfig as { basename?: string };
  if (!basename || basename === '/') {
    return '';
  }
  const trimmed = String(basename).replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

type RouteCategory =
  | 'desktop'
  | 'desktop-workspace'
  | 'desktop-crspy-now'
  | 'desktop-framework'
  | 'main'
  | 'translation-agent'
  | 'knowledge'
  | 'cloud'
  | 'earphones'
  | 'music'
  | 'subscribe'
  | 'points'
  | 'network'
  | 'memory'
  | 'gce'
  | 'workspace'
  | 'my'
  | 'meeting'
  | 'focus'
  | 'motion'
  | 'agreement'
  | 'other'
  | 'ui-component';

type RouteItemBase = {
  path: string;
  search?: string;
  title: string;
  titleKey?: string;
  category: RouteCategory;
  /** 工作台侧栏二级分组（同 category 内） */
  routeGroup?: string;
  previewKey?: string;
  /** 覆盖分类默认预览尺寸（如图标库 PC 端 960×640） */
  previewSizeKey?: string;
  allowScroll?: boolean;
  /** 移动端预览框内固定视口高度，由页面内部承担滚动（如对话列表） */
  previewFixedViewport?: boolean;
  previewStatusBarTheme?: 'light' | 'dark';
  previewBackground?: string;
};

const DEFAULT_ROUTE_PATH = '/my/personal-center';

/** 工作台左侧「知识库」分组（顺序即展示顺序）；单独常量避免合并时漏项 */
const KNOWLEDGE_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/knowledge/k01-knowledge-home',
    title: '00. 知识库首页',
    titleKey: 'message-knowledge:k01KnowledgeHomePageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k01-knowledge-home',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k01-status',
    title: '01. 知识加工状态',
    titleKey: 'message-knowledge:k01PageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k01-status',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k05-knowledge-fragments',
    title: '05. 知识脉络·碎片',
    titleKey: 'message-knowledge:k05PageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k05-fragments',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k06-fragment-station',
    title: '06. 碎片站',
    titleKey: 'message-knowledge:k06PageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k06-fragment-station',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k07-more-knowledge',
    title: '07. 更多知识库',
    titleKey: 'message-knowledge:k07PageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k07-more-knowledge',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k08-processing-dynamics',
    title: '08. 知识加工动态',
    titleKey: 'message-knowledge:k08PageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k08-processing-dynamics',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k09-upload-detail',
    title: '09. 上传详情',
    titleKey: 'message-knowledge:k09PageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k09-upload-detail',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k10-batch-operations',
    title: '10. 批量操作',
    titleKey: 'message-knowledge:k10PageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k10-batch-operations',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k02-knowledge-acquisition',
    title: '02. 知识采集',
    titleKey: 'message-knowledge:k02PageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k02-acquisition',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k04-merge-fragments',
    title: '04. 合并碎片',
    titleKey: 'message-knowledge:k04NavTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k04-merge-fragments',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/knowledge/k04-knowledge-detail',
    title: '04. 知识库详情',
    titleKey: 'message-knowledge:k04DetailPageTitle',
    category: 'knowledge',
    previewKey: 'knowledge-k04-detail',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台左侧「私有云」分组（与 `src/pages/cloud` 目录一致） */
const CLOUD_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/cloud/c01-private-cloud-home',
    title: 'c01-私有云 · 首页',
    titleKey: 'message-knowledge:c01PrivateCloudHomePageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-private-cloud-home',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c01-meeting-data-mgmt',
    title: 'c01-会议数据管理',
    titleKey: 'message-knowledge:c01MeetingDataMgmtPageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-meeting-data-mgmt',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c01-meeting-content',
    title: 'c01-会议内容',
    titleKey: 'message-knowledge:c01MeetingContentPageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-meeting-content',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c01-storage-space',
    title: 'c01-存储空间',
    titleKey: 'message-knowledge:c01StorageSpacePageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-storage-space',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c01-private-cloud',
    title: 'c01-私有云',
    titleKey: 'message-knowledge:c01PageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-private-cloud',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c01-private-cloud',
    search: 'subscriptionStatus=pro',
    title: 'c01-私有云 - 状态 Pro',
    titleKey: 'message-knowledge:c01PageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-private-cloud-pro',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c01-private-cloud',
    search: 'subscriptionStatus=free',
    title: 'c01-私有云 - 状态 Free',
    titleKey: 'message-knowledge:c01PageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-private-cloud-free',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c01-private-cloud',
    search: 'storageState=overflow',
    title: 'c01-私有云 - 储存空间已超',
    titleKey: 'message-knowledge:c01PageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-private-cloud-overflow',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c02-storage-full',
    title: 'c02-私有云空间已满',
    titleKey: 'message-knowledge:c02PageTitle',
    category: 'cloud',
    previewKey: 'cloud-c02-storage-full',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/cloud/c01-upload-detail',
    title: 'c01-上传详情',
    titleKey: 'message-knowledge:c01UploadDetailPageTitle',
    category: 'cloud',
    previewKey: 'cloud-c01-upload-detail',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台「点数」分组（与 `src/pages/points` 目录对应） */
const POINTS_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/points/p01-points-account',
    title: 'p01-点数账户',
    titleKey: 'points-p01:pageTitle',
    category: 'points',
    previewKey: 'points-p01-points-account',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/points/p02-points-consumption-rules',
    title: 'p02-点数消耗规则',
    titleKey: 'points-p02:pageTitle',
    category: 'points',
    previewKey: 'points-p02-points-consumption-rules',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台「订阅」分组（与 `src/pages/subscribe` 目录对应） */
const SUBSCRIBE_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/subscribe/c01-630-subscription-plan',
    title: 'c01-630. 选择订阅方案',
    titleKey: 'subscribe-c02:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c01-630-subscription-plan',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c02-subscription-plan',
    title: 'c02. 选择订阅方案',
    titleKey: 'subscribe-c02:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c02-subscription-plan',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c02-subscription-plan',
    search: 'view=promo',
    title: 'c02. 选择订阅方案 - 首月特惠',
    titleKey: 'subscribe-c02:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c02-subscription-plan-promo',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c02-subscription-plan',
    search: 'view=pro-active',
    title: 'c02. 选择订阅方案 - Pro 生效中',
    titleKey: 'subscribe-c02:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c02-subscription-plan-pro-active',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c02-subscription-plan',
    search: 'view=expired',
    title: 'c02. 选择订阅方案 - 已失效',
    titleKey: 'subscribe-c02:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c02-subscription-plan-expired',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c04-my-feedback',
    title: 'c04. 我的反馈',
    titleKey: 'subscribe-c04:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c04-my-feedback',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c05-subscription-records',
    title: 'c05. 订阅记录',
    titleKey: 'subscribe-c05:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c05-subscription-records',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c05-subscription-records',
    search: 'view=pro-expired',
    title: 'c05. 订阅记录 - 已失效',
    titleKey: 'subscribe-c05:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c05-subscription-records-expired',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c05-subscription-records',
    search: 'view=free',
    title: 'c05. 订阅记录 - Free',
    titleKey: 'subscribe-c05:pageTitle',
    category: 'subscribe',
    previewKey: 'subscribe-c05-subscription-records-free',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c06-invoice',
    title: 'c06. 开票',
    category: 'subscribe',
    previewKey: 'subscribe-c06-invoice',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/subscribe/c06-invoice',
    search: 'status=invoiced',
    title: 'c06. 查看发票',
    category: 'subscribe',
    previewKey: 'subscribe-c06-invoice-issued',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台「耳机」分组（与 `src/pages/earphones` 目录对应） */
const EARPHONES_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/earphones/e02-control',
    title: 'e02. 耳机控制',
    titleKey: 'message-earphones:pageTitle',
    category: 'earphones',
    previewKey: 'earphones-e02-control',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/earphones/e03-noise-mode',
    title: 'e03. 降噪模式',
    titleKey: 'message-earphones:noiseModePageTitle',
    category: 'earphones',
    previewKey: 'earphones-e03-noise-mode',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/earphones/e04-eq',
    title: 'e04. EQ均衡器',
    titleKey: 'message-earphones:eqPageTitle',
    category: 'earphones',
    previewKey: 'earphones-e04-eq',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/earphones/e05-key-custom',
    title: 'e05. 按键自定义',
    titleKey: 'message-earphones:keyCustomPageTitle',
    category: 'earphones',
    previewKey: 'earphones-e05-key-custom',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台左侧「音乐」分组 */
const MUSIC_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/music/music-recommend-discover',
    title: 'm01. 音乐推荐 · 发现',
    titleKey: 'message-music:m01PageTitle',
    category: 'music',
    previewKey: 'music-m01-recommend-discover',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/music/music-recommend-playlist-detail',
    title: 'm02. 歌单详情',
    titleKey: 'message-music:m02PageTitle',
    category: 'music',
    previewKey: 'music-m02-recommend-playlist-detail',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/music/music-recommend-playlist-detail',
    search: 'view=recommended',
    title: 'm02. 歌单详情 · 推荐歌单',
    titleKey: 'message-music:m02PageTitle',
    category: 'music',
    previewKey: 'music-m02-recommend-playlist-detail-recommended',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/music/music-recommend-playlist-detail',
    search: 'view=spotify',
    title: 'm02. 歌单详情 · Spotify',
    titleKey: 'message-music:m02PageTitle',
    category: 'music',
    previewKey: 'music-m02-recommend-playlist-detail-spotify',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/music/music-favorite-songs',
    title: 'm03. 收藏歌曲',
    titleKey: 'message-music:m03PageTitle',
    category: 'music',
    previewKey: 'music-m03-favorite-songs',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/music/music-favorite-songs',
    search: 'view=history',
    title: 'm03. 收藏歌曲 · 播放历史',
    titleKey: 'message-music:m03HistoryTitle',
    category: 'music',
    previewKey: 'music-m03-favorite-songs-history',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/music/music-favorite-songs-list-sort',
    title: 'm04. 收藏歌曲 · 列表排序',
    titleKey: 'message-music:m04PageTitle',
    category: 'music',
    previewKey: 'music-m04-favorite-songs-list-sort',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台左侧「翻译智能体」分组 */
const TRANSLATION_AGENT_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/translation-agent/home',
    title: '翻译智能体首页',
    titleKey: 'translation-agent-home:menuTitle',
    category: 'translation-agent',
    previewKey: 'translation-agent-home',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/translation-agent/input',
    title: '翻译智能体·输入',
    titleKey: 'translation-agent-home:menuTitleInput',
    category: 'translation-agent',
    previewKey: 'translation-agent-input',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/translation-agent/input-card-preview',
    title: '对话流-卡片',
    titleKey: 'translation-agent-home:menuTitleInputCard',
    category: 'translation-agent',
    previewKey: 'translation-agent-input-card-preview',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台「Workspace」分组 */
const WORKSPACE_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/workspace/card-to-code',
    title: '01. 任务拆解',
    titleKey: 'workspace:menuTitle',
    category: 'workspace',
    previewKey: 'workspace-card-to-code',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/workspace/workbench-entry',
    title: '02. 工作台入口',
    titleKey: 'workspace:workbenchEntryMenuTitle',
    category: 'workspace',
    previewKey: 'workspace-workbench-entry',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  {
    path: '/workspace/workbench-new',
    title: '03. 新建工作台',
    titleKey: 'workspace:workbenchNewMenuTitle',
    category: 'workspace',
    previewKey: 'workspace-workbench-new',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  {
    path: '/workspace/workbench-list',
    title: '04. 工作台列表',
    titleKey: 'workspace:workbenchListMenuTitle',
    category: 'workspace',
    previewKey: 'workspace-workbench-list',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/workspace/task-plan',
    title: '05. 对话列表',
    titleKey: 'workspace:taskPlanMenuTitle',
    category: 'workspace',
    previewKey: 'workspace-task-plan',
    allowScroll: false,
    previewFixedViewport: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/workspace/document-list',
    title: '06. 文档列表',
    titleKey: 'workspace:documentListMenuTitle',
    category: 'workspace',
    previewKey: 'workspace-document-list',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台「GCE」分组 */
const GCE_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/gce/gce-goal',
    title: 'GCE目标',
    titleKey: 'gce-goal:pageTitle',
    category: 'gce',
    previewKey: 'gce-goal',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台「记忆」分组 */
const MEMORY_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/memory/memory-detail-goal',
    title: '01. 记忆详情-目标',
    titleKey: 'memory-detail-goal:pageTitle',
    category: 'memory',
    previewKey: 'memory-detail-goal',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/memory/memory-list',
    title: '02. 记忆列表页',
    titleKey: 'memory-list:pageTitle',
    category: 'memory',
    previewKey: 'memory-list',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/memory/memory-settings',
    title: '03. 记忆设置',
    titleKey: 'memory-settings:pageTitle',
    category: 'memory',
    previewKey: 'memory-settings',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
];

const NETWORK_WORKBENCH_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/network/contacts-list',
    title: '01. 人脉列表',
    titleKey: 'network-contacts:pageTitle',
    category: 'network',
    previewKey: 'network-contacts-list',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/network/contact-detail',
    title: '02. 人脉详情',
    titleKey: 'network-contact-detail:pageTitle',
    category: 'network',
    previewKey: 'network-contact-detail',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
];

/** 工作台「桌面端 · 工作台」分组（紧挨桌面端页面下方） */
const DESKTOP_WORKSPACE_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/desktop/workspace/task-breakdown',
    title: '00任务拆解',
    titleKey: 'workspace:desktopTaskBreakdownMenuTitle',
    category: 'desktop-workspace',
    previewKey: 'desktop-workspace-task-breakdown',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/workspace',
    title: '01工作台',
    titleKey: 'workspace:desktopWorkspaceMenuTitle',
    category: 'desktop-workspace',
    previewKey: 'desktop-workspace',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/workspace/workbench-context',
    title: '02工作台上下文',
    titleKey: 'workspace:desktopWorkbenchContextMenuTitle',
    category: 'desktop-workspace',
    previewKey: 'desktop-workspace-workbench-context',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/workspace/manual-edit',
    title: '03工作台手动编辑',
    titleKey: 'workspace:desktopManualEditMenuTitle',
    category: 'desktop-workspace',
    previewKey: 'desktop-workspace-manual-edit',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/workspace/smart-edit',
    title: '04工作台智能编辑',
    titleKey: 'workspace:desktopSmartEditMenuTitle',
    category: 'desktop-workspace',
    previewKey: 'desktop-workspace-smart-edit',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/workspace/other-states',
    title: '05其他状态',
    titleKey: 'workspace:desktopOtherStatesMenuTitle',
    category: 'desktop-workspace',
    previewKey: 'desktop-workspace-other-states',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/workspace/empty-state',
    title: '06空状态',
    titleKey: 'workspace:desktopEmptyStateMenuTitle',
    category: 'desktop-workspace',
    previewKey: 'desktop-workspace-empty-state',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
];

/** 工作台「桌面端 · 主对话需求」分组（紧挨 Workspace 下方） */
const DESKTOP_CRSPY_NOW_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/desktop/crspy-now',
    title: '01.Crspy Now',
    titleKey: 'crspy-now:menuTitle',
    category: 'desktop-crspy-now',
    previewKey: 'desktop-crspy-now',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/crspy-private-cloud-upload',
    title: '02.移动云上传',
    titleKey: 'crspy-private-cloud-upload:menuTitle',
    category: 'desktop-crspy-now',
    previewKey: 'desktop-crspy-private-cloud-upload',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/crspy-after-file-upload',
    title: '03.文件上传后',
    titleKey: 'crspy-after-file-upload:menuTitle',
    category: 'desktop-crspy-now',
    previewKey: 'desktop-crspy-after-file-upload',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#e5e5e5',
  },
];

/** 工作台「桌面端框架」分组（紧挨主对话需求页面下方） */
const DESKTOP_FRAMEWORK_ROUTES: readonly RouteItemBase[] = [
  {
    path: '/desktop/home-framework-click-state',
    title: '01.首页框架点击状态',
    titleKey: 'home-framework-click-state:menuTitle',
    category: 'desktop-framework',
    previewKey: 'desktop-home-framework-click-state',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#E5E5E5',
  },
  {
    path: '/desktop/sidebar-collapsed',
    title: '02.侧边栏收起',
    titleKey: 'sidebar-collapsed:menuTitle',
    category: 'desktop-framework',
    previewKey: 'desktop-sidebar-collapsed',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#E5E5E5',
  },
  {
    path: '/desktop/chat-framework',
    title: '03.对话框架',
    titleKey: 'chat-framework:menuTitle',
    category: 'desktop-framework',
    previewKey: 'desktop-chat-framework',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#E5E5E5',
  },
  {
    path: '/desktop/desktop-framework',
    title: '桌面端框架',
    titleKey: 'desktop-layout:pageTitle',
    category: 'desktop-framework',
    previewKey: 'desktop-layout',
    allowScroll: false,
    previewSizeKey: '1440x960',
    previewBackground: '#E5E5E5',
  },
];

const ROUTE_ITEMS = [
  {
    path: '/meeting-record-voiceprint-tip',
    title: '01. 首页-声纹Tips',
    titleKey: 'common:meetingRecordVoiceprintTipTitle',
    category: 'meeting',
    previewKey: 'meeting-record-voiceprint-tip',
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/meeting-record-processing-tip',
    title: '02. 首页-转写中Tips',
    titleKey: 'common:meetingRecordProcessingTipTitle',
    category: 'meeting',
    previewKey: 'meeting-record-processing-tip',
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/meeting-record-empty',
    title: '03. 首页-空状态',
    titleKey: 'common:meetingRecordEmptyTitle',
    category: 'meeting',
    previewKey: 'meeting-record-empty',
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/meeting/consent-reminder',
    title: '04. 录音中-同意Tips',
    titleKey: 'meeting-record:consentReminder.pageTitle',
    category: 'meeting',
    previewKey: 'meeting-consent-reminder',
    allowScroll: false,
  },
  {
    path: '/meeting/recording-active-wave',
    title: '05. 录音中',
    titleKey: 'meeting-record:recordingActiveWave.previewTitle',
    category: 'meeting',
    previewKey: 'meeting-recording-active-wave',
    allowScroll: false,
  },
  {
    path: '/meeting/original-drafting',
    title: '06. 标记后的原文转写',
    titleKey: 'meeting-record:originalDrafting.tabs.transcription',
    category: 'meeting',
    previewKey: 'meeting-original-drafting',
    allowScroll: true,
  },
  {
    path: '/meeting/more',
    title: '07. 会议更多',
    titleKey: 'meeting-record:morePage.title',
    category: 'meeting',
    previewKey: 'meeting-more',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  {
    path: '/meeting/my-voiceprint',
    title: '08. 我的声纹 (有数据)',
    titleKey: 'meeting-record-voiceprint-tip:voiceprintFlow.myVoiceprint.pageTitle',
    category: 'meeting',
    previewKey: 'meeting-my-voiceprint',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  {
    path: '/meeting/my-voiceprint-empty',
    title: '09. 我的声纹 (空)',
    titleKey: 'meeting-record-voiceprint-tip:voiceprintFlow.myVoiceprintEmpty.pageTitle',
    category: 'meeting',
    previewKey: 'meeting-my-voiceprint-empty',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/meeting-record-playback-speed',
    title: '10. 弹窗-播放速度',
    titleKey: 'meeting-record:playbackSpeed.previewTitle',
    category: 'meeting',
    previewKey: 'meeting-record-playback-speed',
    allowScroll: false,
  },
  {
    path: '/meeting/voiceprint-intro',
    title: '11. 弹窗-声纹录制(首次)',
    titleKey: 'meeting-record-voiceprint-tip:voiceprintFlow.intro.pageTitle',
    category: 'meeting',
    previewKey: 'meeting-voiceprint-intro',
    allowScroll: false,
  },
  {
    path: '/meeting-record-voiceprint-reminder',
    title: '12. 弹窗-声纹录制(已有)',
    titleKey: 'meeting-record-voiceprint-reminder:previewTitle',
    category: 'meeting',
    previewKey: 'meeting-record-voiceprint-reminder',
    allowScroll: false,
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/meeting-upload-parsing-loading',
    title: '13. 弹窗-转写中列表',
    titleKey: 'meeting-upload-parsing-loading:previewTitle',
    category: 'meeting',
    previewKey: 'meeting-upload-parsing-loading',
    allowScroll: false,
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/meeting/translation-receiver-demo',
    title: '14. 翻译收音 Demo',
    titleKey: 'meeting-record:translationReceiverDemo.pageTitle',
    category: 'meeting',
    previewKey: 'meeting-translation-receiver-demo',
    allowScroll: false,
    previewStatusBarTheme: 'dark',
  },
  {
    path: '/meeting/pre-meeting-prep',
    title: '会前准备',
    titleKey: 'meeting-record:preMeetingPrep.previewTitle',
    category: 'meeting',
    previewKey: 'meeting-pre-meeting-prep',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/personal-center',
    title: '01. 个人中心首页',
    titleKey: 'personal-center:pageTitle',
    category: 'my',
    previewKey: 'my-personal-center',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/agent-center',
    title: '02. 智能体中心',
    titleKey: 'agent-center:pageTitle',
    category: 'my',
    previewKey: 'my-agent-center',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/edit-profile',
    title: '03. 编辑资料',
    titleKey: 'edit-profile:pageTitle',
    category: 'my',
    previewKey: 'my-edit-profile',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/settings-personalization',
    title: '04. 个性化',
    titleKey: 'settings-personalization:pageTitle',
    category: 'my',
    previewKey: 'my-settings-personalization',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/settings-preferred-model',
    title: '05. 首选模型',
    titleKey: 'settings-preferred-model:pageTitle',
    category: 'my',
    previewKey: 'my-settings-preferred-model',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/settings-message-notification',
    title: '06. 消息通知',
    titleKey: 'settings-message-notification:pageTitle',
    category: 'my',
    previewKey: 'my-settings-message-notification',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/settings-privacy-data',
    title: '07. 隐私&数据',
    titleKey: 'settings-privacy-data:pageTitle',
    category: 'my',
    previewKey: 'my-settings-privacy-data',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/export-data-email',
    title: '08. 导出数据-邮箱',
    titleKey: 'account-data:exportEmail.pageTitle',
    category: 'my',
    previewKey: 'my-export-data-email',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/export-data-done',
    title: '09. 导出数据-完成',
    titleKey: 'account-data:exportDone.pageTitle',
    category: 'my',
    previewKey: 'my-export-data-done',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/account-deleting',
    title: '10. 账户删除中',
    titleKey: 'account-data:accountDeleting.headline',
    category: 'my',
    previewKey: 'my-account-deleting',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/delete-account',
    title: '11. 删除账户',
    titleKey: 'account-data:deleteAccount.pageTitle',
    category: 'my',
    previewKey: 'my-delete-account',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/settings-account-subscription',
    title: '12. 账号&订阅',
    titleKey: 'settings-account-subscription:pageTitle',
    category: 'my',
    previewKey: 'my-settings-account-subscription',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/settings-preferred-language',
    title: '13. 首选语言',
    titleKey: 'settings-preferred-language:pageTitle',
    category: 'my',
    previewKey: 'my-settings-preferred-language',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/my/settings-sound-management',
    title: '14. 声音管理',
    titleKey: 'settings-sound-management:pageTitle',
    category: 'my',
    previewKey: 'my-settings-sound-management',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/main/home',
    title: '首页主页',
    titleKey: 'message-home:homeHub.menuTitle',
    category: 'main',
    previewKey: 'main-home',
    allowScroll: true,
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/main/messages',
    title: '新用户活动',
    titleKey: 'message-home:messageHub.menuTitle',
    category: 'main',
    previewKey: 'main-messages',
    allowScroll: true,
    previewStatusBarTheme: 'dark',
    previewBackground: 'transparent',
  },
  {
    path: '/main/private-cloud-upload',
    title: '从私有云上传',
    titleKey: 'main-private-cloud-upload:menuTitle',
    category: 'main',
    previewKey: 'main-private-cloud-upload',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  ...MEMORY_WORKBENCH_ROUTES,
  ...GCE_WORKBENCH_ROUTES,
  ...WORKSPACE_WORKBENCH_ROUTES,
  ...NETWORK_WORKBENCH_ROUTES,
  ...TRANSLATION_AGENT_WORKBENCH_ROUTES,
  ...KNOWLEDGE_WORKBENCH_ROUTES,
  ...CLOUD_WORKBENCH_ROUTES,
  ...EARPHONES_WORKBENCH_ROUTES,
  ...MUSIC_WORKBENCH_ROUTES,
  ...SUBSCRIBE_WORKBENCH_ROUTES,
  ...POINTS_WORKBENCH_ROUTES,
  {
    path: '/meeting-record-voiceprint-tip',
    title: '会议录音-录制声纹-提示',
    titleKey: 'common:meetingRecordVoiceprintTipTitle',
    category: 'meeting',
    previewKey: 'meeting-record-voiceprint-tip',
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/meeting-record-processing-tip',
    title: '会议录音-处理中提示',
    titleKey: 'common:meetingRecordProcessingTipTitle',
    category: 'meeting',
    previewKey: 'meeting-record-processing-tip',
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/meeting-record-empty',
    title: '会议录音-空状态',
    titleKey: 'common:meetingRecordEmptyTitle',
    category: 'meeting',
    previewKey: 'meeting-record-empty',
    previewBackground:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 244, 244, 0.94) 38%, #f4f4f4 100%)',
  },
  {
    path: '/meeting/translation-receiver-demo',
    title: '会议录音-翻译收音 Demo',
    titleKey: 'meeting-record:translationReceiverDemo.pageTitle',
    category: 'meeting',
    previewKey: 'meeting-translation-receiver-demo',
    allowScroll: false,
    previewStatusBarTheme: 'dark',
  },
  {
    path: '/focus/schedule-create',
    title: '创建日程',
    titleKey: 'schedule-create:pageTitle',
    category: 'focus',
    previewKey: 'focus-schedule-create',
    allowScroll: false,
  },
  {
    path: '/focus/schedule-cards',
    title: '日程卡片',
    titleKey: 'schedule-cards:pageTitle',
    category: 'focus',
    previewKey: 'focus-schedule-cards',
    allowScroll: false,
  },
  {
    path: '/focus',
    title: 'Focus头部动画',
    titleKey: 'focus:pageTitle',
    category: 'motion',
    previewKey: 'focus',
    allowScroll: false,
  },
  {
    path: '/motion/focus-background',
    title: 'Focus 背景动画',
    titleKey: 'focus-background:pageTitle',
    category: 'motion',
    previewKey: 'motion-focus-background',
    allowScroll: false,
  },
  {
    path: '/motion/lottie-icon',
    title: 'Lottie Icon',
    titleKey: 'lottie-icon:pageTitle',
    category: 'motion',
    previewKey: 'motion-lottie-icon',
  },
  {
    path: '/motion/volume-wave-motion',
    title: 'Volume Wave Motion',
    category: 'motion',
    previewKey: 'motion-volume-wave-motion',
    allowScroll: false,
  },
  {
    path: '/motion/fullcalendar-demo',
    title: 'FullCalendar 日历',
    titleKey: 'fullcalendar-demo:pageTitle',
    category: 'motion',
    previewKey: 'motion-fullcalendar-demo',
  },
  {
    path: '/motion/loading-button',
    title: 'Loading 按钮',
    titleKey: 'loading-button:pageTitle',
    category: 'motion',
    previewKey: 'motion-loading-button',
  },
  {
    path: '/motion/sonic-glow',
    title: 'Sonic Glow 动效',
    titleKey: 'sonic-glow:pageTitle',
    category: 'motion',
    previewKey: 'motion-sonic-glow',
    allowScroll: false,
  },
  {
    path: '/motion/voice-loading-modal',
    title: '声音复刻 Loading',
    titleKey: 'voice-loading-modal:pageTitle',
    category: 'motion',
    previewKey: 'motion-voice-loading-modal',
  },
  {
    path: '/focus/schedule-detail-card',
    title: 'AI Loading 动画',
    titleKey: 'schedule-detail-card:pageTitle',
    category: 'motion',
    previewKey: 'focus-schedule-detail-card',
    allowScroll: false,
  },
  {
    path: '/focus/focus-mode',
    title: '专注模式',
    titleKey: 'focus-mode:pageTitle',
    category: 'motion',
    previewKey: 'focus-mode',
    allowScroll: false,
  },
  {
    path: '/agreement/privacy',
    title: '隐私政策',
    titleKey: 'privacy:pageTitle',
    category: 'agreement',
    previewKey: 'agreement-privacy',
  },
  {
    path: '/agreement/record',
    title: '录音生成协议',
    titleKey: 'record:pageTitle',
    category: 'agreement',
    previewKey: 'agreement-record',
  },
  {
    path: '/agreement/user',
    title: '用户协议',
    titleKey: 'user:pageTitle',
    category: 'agreement',
    previewKey: 'agreement-user',
  },
  {
    path: '/desktop/calendar-main',
    title: '日历主页面',
    titleKey: 'calendar-main:pageTitle',
    category: 'desktop',
    previewKey: 'desktop-calendar-main',
    previewSizeKey: '1440x900',
    allowScroll: false,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/pre-meeting-prep',
    title: '会前准备',
    titleKey: 'meeting-record:preMeetingPrep.previewTitle',
    category: 'desktop',
    previewKey: 'desktop-pre-meeting-prep',
    previewSizeKey: '1440x900',
    allowScroll: false,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/personal-center',
    title: '个人中心',
    titleKey: 'desktop-personal-center:pageTitle',
    category: 'desktop',
    previewKey: 'desktop-personal-center',
    previewSizeKey: '1440x900',
    allowScroll: false,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/subscription',
    title: '桌面端订阅',
    titleKey: 'desktop-subscription:pageTitle',
    category: 'desktop',
    previewKey: 'desktop-subscription',
    previewSizeKey: '1440x900',
    allowScroll: false,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/base/ai-knowledge-base',
    title: 'PA AI 知识库',
    titleKey: 'ai-knowledge-base:pageTitle',
    category: 'desktop',
    previewKey: 'ai-knowledge-base',
    allowScroll: false,
  },
  {
    path: '/desktop/fwk-work-checklist',
    title: 'FWK 工作清单',
    titleKey: 'fwk-work-checklist:pageTitle',
    category: 'desktop',
    previewKey: 'desktop-fwk-work-checklist',
    allowScroll: false,
    previewBackground: 'var(--background)',
  },
  ...DESKTOP_WORKSPACE_ROUTES,
  ...DESKTOP_CRSPY_NOW_ROUTES,
  ...DESKTOP_FRAMEWORK_ROUTES,
  {
    path: '/desktop/selection-add-to-chat',
    title: '划词添加到对话',
    titleKey: 'selection-add-to-chat:pageTitle',
    category: 'desktop',
    previewKey: 'desktop-selection-add-to-chat',
    allowScroll: true,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/document-edit-chapters',
    title: '章节',
    titleKey: 'document-edit-chapters:pageTitle',
    category: 'desktop',
    routeGroup: 'document-edit',
    previewKey: 'desktop-document-edit-chapters',
    allowScroll: true,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/document-edit-chapters-updating-text',
    title: '章节-调整生效中',
    titleKey: 'document-edit-chapters:pageTitleUpdatingText',
    category: 'desktop',
    routeGroup: 'document-edit',
    previewKey: 'desktop-document-edit-chapters-updating-text',
    allowScroll: true,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/document-edit-chapters-copy',
    title: '同步正文修改',
    titleKey: 'document-edit-chapters:pageTitleCopy',
    category: 'desktop',
    routeGroup: 'document-edit',
    previewKey: 'desktop-document-edit-chapters-copy',
    allowScroll: true,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/document-edit-overview',
    title: '总览',
    titleKey: 'document-edit-overview:pageTitle',
    category: 'desktop',
    routeGroup: 'document-edit',
    previewKey: 'desktop-document-edit-overview',
    allowScroll: true,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/document-edit-overview-updating',
    title: '总览-调整生效中',
    titleKey: 'document-edit-overview:pageTitleUpdating',
    category: 'desktop',
    routeGroup: 'document-edit',
    previewKey: 'desktop-document-edit-overview-updating',
    allowScroll: true,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/desktop/document-edit-manual',
    title: '手动编辑',
    titleKey: 'document-edit-manual:pageTitle',
    category: 'desktop',
    routeGroup: 'document-edit',
    previewKey: 'desktop-document-edit-manual',
    allowScroll: true,
    previewBackground: '#e5e5e5',
  },
  {
    path: '/demos/calendar',
    title: 'Calendar 日历组件',
    titleKey: 'calendar:pageTitle',
    category: 'other',
    previewKey: 'demos-calendar',
  },
  {
    path: '/demos/font',
    title: '字体演示',
    titleKey: 'common:demosFontTitle',
    category: 'other',
    previewKey: 'demos-font',
  },
  {
    path: '/demos/lang',
    title: 'i18n 多语言示例',
    titleKey: 'common:demosLangTitle',
    category: 'other',
    previewKey: 'demos-lang',
  },
  {
    path: '/ui-component/hojoButton',
    title: '按钮',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-button',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoPopup',
    title: '弹窗',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-popup',
    allowScroll: true,
  },
  {
    path: '/knowledge/hojo-card-more-popover',
    title: 'HojoCardMorePopover',
    titleKey: 'message-knowledge:hojoCardMorePopoverPageTitle',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-card-more-popover',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/ui-component/hojoToast',
    title: 'Toast',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-toast',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoMessage',
    title: '全局 Message',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-message',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoTimePicker',
    title: '时间选择',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-time-picker',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoHeader',
    title: '头部导航',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-header',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoSpin',
    title: '加载动画',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-spin',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoCalendar',
    title: '日历',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-calendar',
    previewSizeKey: '1440x900',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoCalendarKitPage',
    title: 'Calendar Kit',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-calendar-kit',
    previewSizeKey: '1440x900',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoLoadingDot',
    title: 'Loading Dot',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-loading-dot',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoTabs',
    title: 'Tabs',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-tabs',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoEmptyContent',
    title: '空态',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-empty-content',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoMobileDialog',
    title: 'Dialog',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-mobile-dialog',
    allowScroll: true,
  },
  {
    path: '/ui-component/hojoModal',
    title: '桌面端 HojoModal',
    category: 'ui-component',
    previewKey: 'ui-component-hojo-modal',
    previewSizeKey: '960x640',
    allowScroll: true,
  },
  {
    path: '/ui-component/mobileCard',
    title: 'Card',
    category: 'ui-component',
    previewKey: 'ui-component-mobile-card',
    allowScroll: true,
  },
  {
    path: '/ui-component/iconLibrary',
    title: '图标库',
    titleKey: 'icon-library:pageTitle',
    category: 'ui-component',
    previewKey: 'ui-component-icon-library',
    previewSizeKey: '1440x900',
    previewBackground: '#FAFAFC',
    allowScroll: true,
  },
  {
    path: '/ui-component/mobileSettingsSwitch',
    title: 'Switch',
    category: 'ui-component',
    previewKey: 'ui-component-mobile-settings-switch',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/ui-component/mobileGroupedLinkList',
    title: '设置列表组件',
    category: 'ui-component',
    previewKey: 'ui-component-mobile-grouped-link-list',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
  {
    path: '/ui-component/mobileSectionDivider',
    title: '组间分割线',
    category: 'ui-component',
    previewKey: 'ui-component-mobile-section-divider',
    allowScroll: true,
    previewBackground: 'var(--background)',
  },
] as const satisfies readonly RouteItemBase[];

type RouteItem = RouteItemBase;

/** 工作台侧栏二级分组标题（固定中文） */
const ROUTE_GROUP_CONFIG: Record<string, { label: string }> = {
  'document-edit': { label: '文档编辑' },
};

type RouteListSegment =
  | { type: 'route'; route: RouteItem }
  | { type: 'group'; groupKey: string; label: string; routes: RouteItem[] };

const buildRouteSegments = (routes: RouteItem[]): RouteListSegment[] => {
  const segments: RouteListSegment[] = [];
  let index = 0;
  while (index < routes.length) {
    const route = routes[index];
    if (!route.routeGroup) {
      segments.push({ type: 'route', route });
      index += 1;
      continue;
    }
    const groupKey = route.routeGroup;
    const groupRoutes: RouteItem[] = [];
    while (index < routes.length && routes[index].routeGroup === groupKey) {
      groupRoutes.push(routes[index]);
      index += 1;
    }
    segments.push({
      type: 'group',
      groupKey,
      label: ROUTE_GROUP_CONFIG[groupKey]?.label ?? groupKey,
      routes: groupRoutes,
    });
  }
  return segments;
};

const getRouteGroupKey = (category: RouteCategory, groupKey: string) => `${category}:${groupKey}`;

/** 工作台左侧分类标题固定中文，不随 i18n 切换（与 ROUTE_ITEMS[].title 一致，便于协作）。 */
const CATEGORY_CONFIG: Record<RouteCategory, { label: string }> = {
  desktop: { label: '桌面端页面' },
  'desktop-workspace': { label: '工作台' },
  'desktop-crspy-now': { label: '主对话页面' },
  'desktop-framework': { label: '桌面端框架' },
  main: { label: '主页' },
  'translation-agent': { label: '翻译智能体' },
  knowledge: { label: '知识库' },
  cloud: { label: '私有云' },
  earphones: { label: '耳机' },
  music: { label: '音乐' },
  subscribe: { label: '订阅' },
  points: { label: '点数' },
  network: { label: '人脉' },
  memory: { label: '记忆' },
  gce: { label: 'GCE' },
  workspace: { label: 'Workspace' },
  my: { label: '个人中心' },
  meeting: { label: '会议' },
  focus: { label: '日程管理' },
  motion: { label: '动效' },
  agreement: { label: '协议' },
  other: { label: '其他' },
  'ui-component': { label: 'UI组件库' },
};

/** 无子路由时也显示分组（便于后续把下线页面挪入）。 */
const CATEGORY_ALWAYS_VISIBLE: ReadonlySet<RouteCategory> = new Set();

/** 侧栏顶部「APP端 / PC端」Tab；归入 PC 端的分类（新增 PC 关键帧分类时在此追加） */
type WorkbenchEnd = 'app' | 'pc';
const PC_CATEGORIES: ReadonlySet<RouteCategory> = new Set([
  'desktop',
  'desktop-workspace',
  'desktop-crspy-now',
  'desktop-framework',
]);

const isPcPreviewCategory = (category: RouteCategory) => PC_CATEGORIES.has(category);

const CATEGORY_ORDER: RouteCategory[] = [
  'desktop',
  'desktop-workspace',
  'desktop-crspy-now',
  'desktop-framework',
  'main',
  'translation-agent',
  'knowledge',
  'cloud',
  'earphones',
  'music',
  'subscribe',
  'points',
  'network',
  'memory',
  'gce',
  'workspace',
  'my',
  'meeting',
  'focus',
  'motion',
  'agreement',
  'other',
  'ui-component',
];

const CATEGORY_ICON_STYLE: React.CSSProperties = { fontSize: 16 };

const CATEGORY_ICONS: Record<RouteCategory, React.ReactNode> = {
  desktop: <DashboardFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  'desktop-workspace': <AppstoreOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  'desktop-crspy-now': <CommentOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  'desktop-framework': <DesktopOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  main: <HomeFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  'translation-agent': <TranslationOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  knowledge: <FolderOpenFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  cloud: <CloudFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  earphones: <AudioOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  music: <SoundFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  subscribe: <FileTextFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  points: <GiftOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  network: <TeamOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  memory: <BookFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  gce: <AimOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  workspace: <AppstoreOutlined style={CATEGORY_ICON_STYLE} aria-hidden />,
  my: <MobileFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  meeting: <AudioFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  focus: <CalendarFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  motion: <PlayCircleFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  agreement: <FileTextFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  other: <FolderOpenFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
  'ui-component': <ApiFilled style={CATEGORY_ICON_STYLE} aria-hidden />,
};

const ROUTE_BY_PATH = ROUTE_ITEMS.reduce<Record<string, RouteItem>>((acc, route) => {
  acc[route.path] = route;
  return acc;
}, {});

const ROUTE_BY_PREVIEW_KEY = ROUTE_ITEMS.reduce<Record<string, RouteItem>>((acc, route) => {
  if (route.previewKey) {
    acc[route.previewKey] = route;
  }
  return acc;
}, {});

const getRouteLocationKey = (path: string, search?: string) => {
  const normalized = (search ?? '').replace(/^\?+/, '').trim();
  return normalized ? `${path}?${normalized}` : path;
};

const ROUTE_BY_LOCATION = ROUTE_ITEMS.reduce<Record<string, RouteItem>>((acc, route) => {
  const routeSearch = 'search' in route ? route.search : undefined;
  acc[getRouteLocationKey(route.path, routeSearch)] = route;
  return acc;
}, {});

/** 页面迁移后仍兼容旧 `?page=` 参数 */
const LEGACY_PREVIEW_KEY_ALIASES: Record<string, string> = {
  /** 旧 knowledge 分组下的私有云入口，统一指向 cloud 分组 */
  'knowledge-c01-private-cloud': 'cloud-c01-private-cloud',
  /** 已失效（expired）状态已删除，回落到默认订阅状态 */
  'cloud-c01-private-cloud-expired': 'cloud-c01-private-cloud',
  'knowledge-hojo-card-more-popover': 'ui-component-hojo-card-more-popover',
  earphones: 'earphones-e02-control',
  'main-translation-agent-home': 'translation-agent-home',
  'main-translation-agent-input': 'translation-agent-input',
};
Object.entries(LEGACY_PREVIEW_KEY_ALIASES).forEach(([legacy, next]) => {
  const route = ROUTE_BY_PREVIEW_KEY[next];
  if (route) {
    ROUTE_BY_PREVIEW_KEY[legacy] = route;
  }
});

const MOBILE_PREVIEW_SIZES = [
  { key: '390x844', width: 390, height: 844 },
  { key: '402x874', width: 402, height: 874 },
  { key: '440x956', width: 440, height: 956 },
  { key: '622x874', width: 622, height: 874 },
] as const;

/** 桌面端工作台预览尺寸（下拉仅保留以下选项） */
const DESKTOP_PREVIEW_SIZES = [
  { key: '1440x900', width: 1440, height: 900 },
  { key: '1440x960', width: 1440, height: 960 },
  { key: '960x640', width: 960, height: 640 },
] as const;

const PREVIEW_SIZES = [...MOBILE_PREVIEW_SIZES, ...DESKTOP_PREVIEW_SIZES] as const;

type PreviewSize = { key: string; width: number; height: number };

const DEFAULT_MOBILE_PREVIEW_SIZE_KEY = '402x874';
const DEFAULT_DESKTOP_PREVIEW_SIZE_KEY = '1440x900';

const usesDesktopPreviewLayout = (category: RouteCategory, size: PreviewSize) =>
  category === 'desktop' || isUiComponentCategory(category);

const parsePreviewSizeKey = (key: string): PreviewSize | null => {
  const match = /^(\d+)x(\d+)$/.exec(key);
  if (!match) return null;
  const width = Number(match[1]);
  const height = Number(match[2]);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) return null;
  return { key, width, height };
};

const getPreviewSizeByKey = (key: string, category?: RouteCategory): PreviewSize => {
  const known = PREVIEW_SIZES.find((size) => size.key === key);
  if (known) return known;
  const parsed = parsePreviewSizeKey(key);
  if (parsed) return parsed;
  if (category && isPcPreviewCategory(category)) return getPreviewSizeByKey(DEFAULT_DESKTOP_PREVIEW_SIZE_KEY);
  if (category === 'ui-component') return getUiComponentPreviewSize();
  return MOBILE_PREVIEW_SIZES[1];
};

const getPreviewSizeOptionsForCategory = (category: RouteCategory) => {
  if (isPcPreviewCategory(category)) return DESKTOP_PREVIEW_SIZES;
  /** UI 组件库固定 1440×900，不提供移动端预览尺寸 */
  if (category === 'ui-component') {
    return [getUiComponentPreviewSize()];
  }
  return MOBILE_PREVIEW_SIZES;
};

const appendPreviewSizeOption = (options: readonly PreviewSize[], size: PreviewSize) =>
  options.some((item) => item.key === size.key) ? options : [...options, size];

const getPreviewSizeOptionsForRoute = (route: RouteItem) => {
  let options = getPreviewSizeOptionsForCategory(route.category);
  if (!isPcPreviewCategory(route.category) && route.previewSizeKey === '960x640') {
    const desktopCompact = DESKTOP_PREVIEW_SIZES.find((size) => size.key === '960x640');
    if (desktopCompact) options = appendPreviewSizeOption(options, desktopCompact);
  }
  if (route.previewSizeKey && !isPcPreviewCategory(route.category)) {
    options = appendPreviewSizeOption(options, getPreviewSizeByKey(route.previewSizeKey, route.category));
  }
  return options;
};

const getDefaultPreviewSizeByCategory = (category: RouteCategory) => {
  if (isPcPreviewCategory(category)) return getPreviewSizeByKey(DEFAULT_DESKTOP_PREVIEW_SIZE_KEY);
  if (category === 'ui-component') return getUiComponentPreviewSize();
  return getPreviewSizeByKey(DEFAULT_MOBILE_PREVIEW_SIZE_KEY);
};

const getDefaultPreviewSizeForRoute = (route: RouteItem) => {
  if (isUiComponentCategory(route.category)) {
    return getUiComponentPreviewSize();
  }
  if (route.previewSizeKey) {
    const options = getPreviewSizeOptionsForCategory(route.category);
    const matched = options.find((size) => size.key === route.previewSizeKey);
    if (matched) return matched;
    if (!isPcPreviewCategory(route.category)) {
      return getPreviewSizeByKey(route.previewSizeKey, route.category);
    }
  }
  return getDefaultPreviewSizeByCategory(route.category);
};

const getInitialPreviewSize = () => {
  if (typeof window === 'undefined') {
    return getDefaultPreviewSizeForRoute(ROUTE_BY_PATH[DEFAULT_ROUTE_PATH]);
  }
  const route = ROUTE_BY_PATH[window.location.pathname] ?? ROUTE_BY_PATH[DEFAULT_ROUTE_PATH];
  return getDefaultPreviewSizeForRoute(route);
};

export default function Layout() {
  const [searchParams] = useSearchParams();
  const isMobileWorkbench = useWorkbenchMobileViewport();

  /** 手机全屏预览时用于打开与桌面一致的页面列表（Drawer） */
  const [mobileWorkbenchNavOpen, setMobileWorkbenchNavOpen] = useState(false);
  /** 左下角入口默认隐藏；双指按住屏幕约 480ms 切换显示/隐藏 */
  const [mobileWorkbenchNavFabRevealed, setMobileWorkbenchNavFabRevealed] = useState(false);
  const twoFingerHoldTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [selectedLocale, setSelectedLocale] = useState<Locale>(defaultLocale as Locale);
  const [selectedSize, setSelectedSize] = useState<PreviewSize>(getInitialPreviewSize);
  const [workbenchEnd, setWorkbenchEnd] = useState<WorkbenchEnd>('app');
  const previewColumnRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(1);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    Object.keys(CATEGORY_CONFIG).forEach((key) => {
      initial[key] = false;
    });
    return initial;
  });
  const [expandedRouteGroups, setExpandedRouteGroups] = useState<Record<string, boolean>>(() => ({
    [getRouteGroupKey('desktop', 'document-edit')]: true,
  }));

  /** 桌面工作台锁 body 防止双滚动；手机全屏预览依赖文档滚动，嵌套 overflow 在 iOS 上易「划不动」 */
  useEffect(() => {
    if (isMobileWorkbench) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    } else {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [isMobileWorkbench]);

  const clearTwoFingerHoldTimer = () => {
    if (twoFingerHoldTimerRef.current != null) {
      clearTimeout(twoFingerHoldTimerRef.current);
      twoFingerHoldTimerRef.current = null;
    }
  };

  /** 双指长按切换工作台导航按钮；单指滑动不误触 */
  useEffect(() => {
    if (!isMobileWorkbench) {
      clearTwoFingerHoldTimer();
      return;
    }

    const HOLD_MS = 480;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 2) {
        return;
      }
      clearTwoFingerHoldTimer();
      twoFingerHoldTimerRef.current = setTimeout(() => {
        twoFingerHoldTimerRef.current = null;
        setMobileWorkbenchNavFabRevealed((v) => !v);
      }, HOLD_MS);
    };

    const onTouchEndOrCancel = (e: TouchEvent) => {
      if (e.touches.length < 2) {
        clearTwoFingerHoldTimer();
      }
    };

    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchend', onTouchEndOrCancel, { passive: true });
    document.addEventListener('touchcancel', onTouchEndOrCancel, { passive: true });

    return () => {
      clearTwoFingerHoldTimer();
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchend', onTouchEndOrCancel);
      document.removeEventListener('touchcancel', onTouchEndOrCancel);
    };
  }, [isMobileWorkbench]);

  useEffect(() => {
    setSelectedLocale(getLocaleOnClient());
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (isMobileWorkbench) {
      html.style.setProperty('--safe-left', 'env(safe-area-inset-left, 0px)');
      html.style.setProperty('--safe-top', 'env(safe-area-inset-top, 0px)');
      html.style.setProperty('--safe-right', 'env(safe-area-inset-right, 0px)');
      html.style.setProperty('--safe-bottom', 'env(safe-area-inset-bottom, 0px)');
      html.style.setProperty('--safe-keyboard', '0px');
    } else {
      const isDesktopSize = selectedSize.width >= 900;
      if (isDesktopSize) {
        html.style.setProperty('--safe-left', '0.0px');
        html.style.setProperty('--safe-top', '0px');
        html.style.setProperty('--safe-right', '0.0px');
        html.style.setProperty('--safe-bottom', '0px');
        html.style.setProperty('--safe-keyboard', '0.0px');
      } else {
        html.style.setProperty('--safe-left', '0.0px');
        html.style.setProperty('--safe-top', '54px');
        html.style.setProperty('--safe-right', '0.0px');
        html.style.setProperty('--safe-bottom', '28px');
        html.style.setProperty('--safe-keyboard', '0.0px');
      }
    }
    return () => {
      html.style.removeProperty('--safe-left');
      html.style.removeProperty('--safe-top');
      html.style.removeProperty('--safe-right');
      html.style.removeProperty('--safe-bottom');
      html.style.removeProperty('--safe-keyboard');
    };
  }, [selectedSize.key, isMobileWorkbench]);

  const currentPath = typeof window === 'undefined' ? DEFAULT_ROUTE_PATH : window.location.pathname;
  const currentSearch = typeof window === 'undefined' ? '' : window.location.search;
  const previewPage = searchParams.get('page');
  const currentLocationKey = getRouteLocationKey(currentPath, currentSearch);
  const currentRoute: RouteItem =
    ROUTE_BY_LOCATION[currentLocationKey] ??
    ROUTE_BY_PATH[currentPath] ??
    (previewPage ? ROUTE_BY_PREVIEW_KEY[previewPage] : undefined) ??
    ROUTE_BY_PATH[DEFAULT_ROUTE_PATH];

  useEffect(() => {
    const defaultSize = getDefaultPreviewSizeForRoute(currentRoute);
    if (isUiComponentCategory(currentRoute.category)) {
      setSelectedSize(defaultSize);
      return;
    }
    const options = getPreviewSizeOptionsForRoute(currentRoute);
    setSelectedSize((prev) => options.find((size) => size.key === prev.key) ?? defaultSize);
  }, [currentRoute.path, currentRoute.category, currentRoute.previewSizeKey]);

  const desktopPreviewLayout = usesDesktopPreviewLayout(currentRoute.category, selectedSize);
  const uiComponentPreview = isUiComponentCategory(currentRoute.category);
  const uiComponentMobilePreviewProps = uiComponentPreview ? getUiComponentMobilePreviewProps() : null;
  const previewAllowScroll = uiComponentMobilePreviewProps
    ? uiComponentMobilePreviewProps.allowScroll
    : (currentRoute.allowScroll ?? true);
  const uiComponentCenteredStage = useUiComponentCenteredStage(currentRoute.category);

  /** 移动端预览框大于可视区时按比例缩小；桌面端 / UI 组件库 1440 固定 100% 比例 */
  useEffect(() => {
    if (isMobileWorkbench || desktopPreviewLayout || isPcPreviewCategory(currentRoute.category)) {
      setPreviewScale(1);
      return undefined;
    }
    const computeScale = () => {
      const column = previewColumnRef.current;
      if (!column) return;
      const availWidth = column.clientWidth - 48;
      const availHeight = column.clientHeight - 24;
      if (availWidth <= 0 || availHeight <= 0) return;
      const next = Math.min(1, availWidth / selectedSize.width, availHeight / selectedSize.height);
      setPreviewScale(Number.isFinite(next) && next > 0 ? next : 1);
    };
    computeScale();
    window.addEventListener('resize', computeScale);
    return () => window.removeEventListener('resize', computeScale);
  }, [
    selectedSize.key,
    selectedSize.width,
    selectedSize.height,
    isMobileWorkbench,
    desktopPreviewLayout,
    currentRoute.category,
  ]);

  useEffect(() => {
    const category = currentRoute.category;
    if (!category) return;
    setWorkbenchEnd(PC_CATEGORIES.has(category) ? 'pc' : 'app');
    setExpandedCategories((prev) => (prev[category] ? prev : { ...prev, [category]: true }));
  }, [currentRoute.category]);

  useEffect(() => {
    if (!currentRoute.routeGroup) return;
    const groupKey = getRouteGroupKey(currentRoute.category, currentRoute.routeGroup);
    setExpandedRouteGroups((prev) => (prev[groupKey] ? prev : { ...prev, [groupKey]: true }));
  }, [currentRoute.category, currentRoute.routeGroup]);

  const groupedRoutes = useMemo(
    () =>
      ROUTE_ITEMS.reduce(
        (acc, route) => {
          if (!acc[route.category]) {
            acc[route.category] = [];
          }
          acc[route.category].push(route);
          return acc;
        },
        {} as Record<RouteCategory, RouteItem[]>,
      ),
    [],
  );

  const supportedLanguages = useMemo(() => languages.filter((item) => item.supported), []);

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const toggleRouteGroup = (category: RouteCategory, groupKey: string) => {
    const key = getRouteGroupKey(category, groupKey);
    setExpandedRouteGroups((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  /** 手机/桌面统一 SPA 跳转，避免 window.open 在移动端被拦截导致「打不开」。 */
  const handleNavigate = (route: RouteItem) => {
    const targetUrl = getRouteLocationKey(route.path, route.search);
    if (targetUrl !== currentLocationKey) {
      history?.push(targetUrl);
    }
    setMobileWorkbenchNavOpen(false);
  };

  /** 切换端 Tab：展开该端分组，并默认定位到该端第一个路由页面 */
  const handleEndChange = (end: WorkbenchEnd) => {
    if (end === workbenchEnd) {
      return;
    }
    setWorkbenchEnd(end);
    if (end === 'pc') {
      setExpandedCategories((prev) => {
        const next = { ...prev };
        PC_CATEGORIES.forEach((category) => {
          next[category] = true;
        });
        return next;
      });
    }
    const firstCategory = CATEGORY_ORDER.find(
      (category) => PC_CATEGORIES.has(category) === (end === 'pc') && (groupedRoutes[category] ?? []).length > 0,
    );
    const firstRoute = firstCategory ? groupedRoutes[firstCategory][0] : undefined;
    if (firstRoute) {
      handleNavigate(firstRoute);
    }
  };

  const mobileDirectPreviewUrl = useMemo(() => {
    if (typeof window === 'undefined') {
      return '';
    }
    const prefix = getWorkbenchPathPrefix();
    const path = currentRoute.path.startsWith('/') ? currentRoute.path : `/${currentRoute.path}`;
    const search = 'search' in currentRoute && currentRoute.search ? currentRoute.search : '';
    return `${window.location.origin}${prefix}${path}${search}`;
  }, [currentRoute]);

  const handleLocaleChange = (locale: Locale) => {
    setSelectedLocale(locale);
    setLocaleOnClient(locale, false);
  };

  const workbenchNavPanel = (
    <>
      <div className={layoutStyles.sidebarHeader}>
        <h1 className={`cnDisplayXsStrong ${layoutStyles.sidebarTitle}`}>页面工作台</h1>
        <div className={layoutStyles.endTabs} role="tablist" aria-label="端切换">
          <button
            type="button"
            role="tab"
            aria-selected={workbenchEnd === 'app'}
            className={`${layoutStyles.endTab} ${workbenchEnd === 'app' ? layoutStyles.endTabActive : ''}`}
            onClick={() => handleEndChange('app')}
          >
            <MobileOutlined className={layoutStyles.endTabIcon} aria-hidden />
            <span>移动端</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={workbenchEnd === 'pc'}
            className={`${layoutStyles.endTab} ${workbenchEnd === 'pc' ? layoutStyles.endTabActive : ''}`}
            onClick={() => handleEndChange('pc')}
          >
            <DesktopOutlined className={layoutStyles.endTabIcon} aria-hidden />
            <span>桌面端</span>
          </button>
        </div>
      </div>
      <div className={layoutStyles.sidebarBody}>
        {CATEGORY_ORDER.map((category) => {
          if (PC_CATEGORIES.has(category) !== (workbenchEnd === 'pc')) {
            return null;
          }
          const routes = groupedRoutes[category] ?? [];
          if (!routes.length && !CATEGORY_ALWAYS_VISIBLE.has(category)) {
            return null;
          }

          const isExpanded = expandedCategories[category];
          const categoryLabel = CATEGORY_CONFIG[category]?.label ?? category;

          return (
            <div key={category} className={layoutStyles.categoryGroup}>
              <div className={layoutStyles.categoryHeader} onClick={() => toggleCategory(category)}>
                <h2 className={`cnBodyM ${layoutStyles.categoryTitle}`}>
                  <span className={layoutStyles.categoryIcon}>{CATEGORY_ICONS[category]}</span>
                  <span className={layoutStyles.categoryName}>{categoryLabel}</span>
                </h2>
                <span className={layoutStyles.categoryCount}>{routes.length}</span>
              </div>
              {isExpanded && (
                <div className={layoutStyles.categoryContent}>
                  {buildRouteSegments(routes).map((segment) => {
                    if (segment.type === 'route') {
                      const route = segment.route;
                      return (
                        <button
                          key={route.path}
                          type="button"
                          className={`${layoutStyles.routeButton} ${
                            getRouteLocationKey(route.path, route.search) === currentLocationKey
                              ? layoutStyles.routeButtonActive
                              : ''
                          }`}
                          onClick={() => handleNavigate(route)}
                        >
                          <span className={`cnBodyM ${layoutStyles.routeLabel}`}>{route.title}</span>
                        </button>
                      );
                    }

                    const groupStateKey = getRouteGroupKey(category, segment.groupKey);
                    const isGroupExpanded = expandedRouteGroups[groupStateKey] ?? false;

                    return (
                      <div key={groupStateKey} className={layoutStyles.routeSubGroup}>
                        <button
                          type="button"
                          className={layoutStyles.routeSubGroupHeader}
                          onClick={() => toggleRouteGroup(category, segment.groupKey)}
                        >
                          <span className={`cnBodyM ${layoutStyles.routeSubGroupLabel}`}>{segment.label}</span>
                          <span className={layoutStyles.routeSubGroupCount}>{segment.routes.length}</span>
                        </button>
                        {isGroupExpanded ? (
                          <div className={layoutStyles.routeSubGroupContent}>
                            {segment.routes.map((route) => (
                              <button
                                key={route.path}
                                type="button"
                                className={`${layoutStyles.routeButton} ${layoutStyles.routeButtonNested} ${
                                  getRouteLocationKey(route.path, route.search) === currentLocationKey
                                    ? layoutStyles.routeButtonActive
                                    : ''
                                }`}
                                onClick={() => handleNavigate(route)}
                              >
                                <span className={`cnBodyM ${layoutStyles.routeLabel}`}>{route.title}</span>
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className={layoutStyles.sidebarFooter}>
        {isMobileWorkbench && mobileDirectPreviewUrl ? (
          <section className={layoutStyles.controlBlock}>
            <div className={layoutStyles.controlHeader}>
              <h3 className={`cnBodyM ${layoutStyles.controlTitle}`}>手机预览地址</h3>
            </div>
            <p className={`cnBodyS ${layoutStyles.controlHint}`}>
              请用下方链接打开当前页；勿在手机使用 localhost，电脑与手机需同一 WiFi。
            </p>
            <a className={layoutStyles.mobilePreviewLink} href={mobileDirectPreviewUrl}>
              {mobileDirectPreviewUrl}
            </a>
          </section>
        ) : null}

        <section className={layoutStyles.controlBlock}>
          <div className={layoutStyles.controlHeader}>
            <h3 className={`cnBodyM ${layoutStyles.controlTitle}`}>Language</h3>
          </div>
          <p className={`cnBodyM ${layoutStyles.controlHint}`}>Default language is English.</p>
          <Select
            value={selectedLocale}
            className={layoutStyles.controlSelect}
            popupClassName={layoutStyles.controlDropdown}
            getPopupContainer={() => document.body}
            onChange={(value) => handleLocaleChange(value as Locale)}
            options={supportedLanguages.map((language) => ({
              value: language.value,
              label: `${language.name} (${language.value})`,
            }))}
          />
        </section>

        <section className={layoutStyles.controlBlock}>
          <div className={layoutStyles.controlHeader}>
            <h3 className={`cnBodyM ${layoutStyles.controlTitle}`}>Preview Size</h3>
          </div>
          <p className={`cnBodyM ${layoutStyles.controlHint}`}>
            {uiComponentPreview
              ? UI_COMPONENT_PREVIEW_SIZE_HINT
              : isPcPreviewCategory(currentRoute.category)
                ? 'Desktop preview uses 100% scale at the selected frame size.'
                : 'Switch the device frame width and height.'}
          </p>
          <Select
            value={selectedSize.key}
            className={layoutStyles.controlSelect}
            popupClassName={layoutStyles.controlDropdown}
            getPopupContainer={() => document.body}
            onChange={(value) => {
              if (uiComponentPreview) return;
              const options = getPreviewSizeOptionsForRoute(currentRoute);
              setSelectedSize(
                options.find((size) => size.key === value) ??
                  getDefaultPreviewSizeForRoute(currentRoute),
              );
            }}
            options={
              uiComponentPreview
                ? getUiComponentPreviewSizeSelectOptions()
                : getPreviewSizeOptionsForRoute(currentRoute).map((size) => ({
                    value: size.key,
                    label: `${size.width} x ${size.height}`,
                  }))
            }
          />
        </section>
      </div>
    </>
  );

  return (
    <ConfigProvider prefixCls="h5-omni">
      <div className={`${layoutStyles.workbench} ${isMobileWorkbench ? layoutStyles.workbenchMobileViewport : ''}`}>
        <div className={`${layoutStyles.shell} ${isMobileWorkbench ? layoutStyles.shellMobileViewport : ''}`}>
          <aside
            className={`${layoutStyles.panel} ${layoutStyles.sidebar} ${
              isMobileWorkbench ? layoutStyles.sidebarMobileHidden : ''
            }`}
          >
            {workbenchNavPanel}
          </aside>

          <main
            className={`${layoutStyles.previewStage} ${
              isPcPreviewCategory(currentRoute.category) ? layoutStyles.previewStageDesktop : ''
            } ${
              uiComponentCenteredStage ? layoutStyles.previewStageUiComponentDesktop : ''
            } ${isMobileWorkbench ? layoutStyles.previewStageMobileViewport : ''}`}
          >
            <div
              className={`${layoutStyles.previewHeader} ${
                isMobileWorkbench ? layoutStyles.previewHeaderMobileHidden : ''
              }`}
            >
              <span className={`cnBodyM ${layoutStyles.previewHeaderLabel}`}>{currentRoute.title}</span>
            </div>
            <div
              ref={previewColumnRef}
              className={`${layoutStyles.previewColumn} ${
                isPcPreviewCategory(currentRoute.category) ? layoutStyles.previewColumnDesktop : ''
              } ${
                uiComponentCenteredStage ? layoutStyles.previewColumnUiComponentDesktop : ''
              } ${isMobileWorkbench ? layoutStyles.previewColumnMobileViewport : ''}`}
            >
              <div
                className={`${layoutStyles.mobileCanvas} ${
                  isMobileWorkbench ? layoutStyles.mobileCanvasMobileViewport : ''
                }`}
              >
                <div
                  className={layoutStyles.previewScaler}
                  style={
                    !isMobileWorkbench && previewScale < 1
                      ? {
                          width: selectedSize.width * previewScale,
                          height: selectedSize.height * previewScale,
                        }
                      : undefined
                  }
                >
                  <div
                    className={layoutStyles.previewScalerInner}
                    style={
                      !isMobileWorkbench && previewScale < 1
                        ? {
                            transform: `scale(${previewScale})`,
                            transformOrigin: 'top left',
                            width: selectedSize.width,
                            height: selectedSize.height,
                          }
                        : undefined
                    }
                  >
                    <MobilePreview
                      width={selectedSize.width}
                      height={selectedSize.height}
                      allowScroll={previewAllowScroll}
                      desktopFixedInnerScroll={uiComponentMobilePreviewProps?.desktopFixedInnerScroll ?? false}
                      statusBarTheme={currentRoute.previewStatusBarTheme ?? 'light'}
                      contentBackground={currentRoute.previewBackground}
                      displayMode={isMobileWorkbench ? 'fullscreen' : 'framed'}
                    >
                      <div
                        className={`light ${layoutStyles.deviceContent} ${
                          currentRoute.category === 'ui-component' ? layoutStyles.deviceContentWithSafeTop : ''
                        } ${
                          (isPcPreviewCategory(currentRoute.category) && currentRoute.allowScroll === false) ||
                          currentRoute.previewFixedViewport
                            ? layoutStyles.deviceContentDesktopInternalScroll
                            : currentRoute.category === 'desktop' && currentRoute.allowScroll !== false
                              ? layoutStyles.deviceContentDesktopAllowScroll
                              : ''
                        }`}
                      >
                        <AliveScope>
                          <Outlet />
                        </AliveScope>
                      </div>
                    </MobilePreview>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>

        {isMobileWorkbench ? (
          <>
            {mobileWorkbenchNavFabRevealed ? (
              <button
                type="button"
                className={layoutStyles.mobileWorkbenchNavFab}
                aria-label="打开工作台页面列表（双指长按屏幕可隐藏此按钮）"
                title="工作台页面列表"
                onClick={() => setMobileWorkbenchNavOpen(true)}
              >
                <MenuOutlined style={{ fontSize: 18 }} />
              </button>
            ) : null}
            <Drawer
              rootClassName={layoutStyles.mobileWorkbenchDrawerRoot}
              title={<span className={layoutStyles.mobileWorkbenchDrawerTitle}>页面列表</span>}
              closable
              placement="left"
              width={304}
              zIndex={10050}
              open={mobileWorkbenchNavOpen}
              onClose={() => setMobileWorkbenchNavOpen(false)}
              styles={{
                header: {
                  background: '#393939',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                },
                body: {
                  padding: 0,
                  background: '#393939',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  minHeight: 0,
                  overflow: 'hidden',
                },
                content: { background: '#393939' },
              }}
            >
              <div className={layoutStyles.mobileWorkbenchDrawerInner}>{workbenchNavPanel}</div>
            </Drawer>
          </>
        ) : null}
      </div>
    </ConfigProvider>
  );
}

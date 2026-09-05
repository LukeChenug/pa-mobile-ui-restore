import { http } from './index';
const basePrefix = '';
export const agentChatSend = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/v0/conversation/chat`,
    ...(data || {}),
  });
};

export const chatVoiceToText = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-voice/v1/asr/file`,
    ...(data || {}),
  });
};

export interface IConversationItem {
  conversationId: string;
  userId: string;
  title: string;
  createdAt: string;
  isRead?: boolean;
}

export interface IConversationListResponse {
  pageId: number;
  pageSize: number;
  totalCount: number;
  pageContent: IConversationItem[];
}

export const getConversationList = async (data: { userId: string; pageId?: number; pageSize?: number }) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-management/api/v0/conversations/list`,
    ...(data || {}),
  });
};

export const deleteConversation = async (data: { conversationId: string; messageId?: string }) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/v0/conversation/delete-chat`,
    ...(data || {}),
  });
};

export const omniGetConversationMessages = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-management/api/v0/conversations/messages/list`,
    ...(data || {}),
  });
};

export const deleteConversationMessage = async (data: { conversationId: string; messageId: string }) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/v0/conversation/message/delete-chat`,
    ...(data || {}),
  });
};

// 获取智能体形象列表
export const getAvatarList = async (data?: object) => {
  return http({
    method: 'get',
    url: '/omniasst-management/api/v0/avatars/list',
    ...(data || {}),
  });
};

// 获取当前用户形象
export const getCurrentUserAvatar = async (data?: object) => {
  return http({
    method: 'get',
    url: '/omniasst-management/api/v0/avatars/current',
    ...(data || {}),
  });
};

// 切换用户形象
export const changeUserAvatar = async (data: object) => {
  return http({
    method: 'get',
    url: '/omniasst-management/api/v0/avatars/switch/{avatarId}',
    ...data,
  });
};

// 终止对话
export const stopConversationChat = async (data: { params: { conversationId: string; messageId: string } }) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-sysagent/v0/conversation/chat/stop`,
    ...(data || {}),
  });
};

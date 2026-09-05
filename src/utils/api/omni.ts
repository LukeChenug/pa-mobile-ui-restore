import { http } from './index';
// import { config } from '@/pages/chat/config';
import { getCozeToken } from '@/pages/chat/utils';

export const omniChatCreate = async (data: object) => {
  return http({
    method: 'post',
    host: 'https://api.coze.cn',
    url: '/v1/conversation/create',
    withCredentials: false,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getCozeToken()}` },
    ...(data || {}),
  });
};

export const omniChatMessageSend = async (data: object) => {
  return http({
    method: 'post',
    host: 'https://api.coze.cn',
    url: '/v3/chat',
    withCredentials: false,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getCozeToken()}` },
    ...(data || {}),
  });
};

export const omniChatVoiceToText = async (data: object) => {
  return http({
    method: 'post',
    host: 'https://api.coze.cn',
    url: '/v1/audio/transcriptions',
    withCredentials: false,
    headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${getCozeToken()}` },
    ...(data || {}),
  });
};

export const omniChatConversationsClear = async (data: object) => {
  return http({
    method: 'post',
    host: 'https://api.coze.cn',
    url: '/v1/conversations/{id}/clear',
    withCredentials: false,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getCozeToken()}` },
    ...(data || {}),
  });
};

import envConfig from '@/config/env';

export function goBackOrHome() {
  if (window.history.length <= 1) {
    localStorage.removeItem('OmniConversationId');
    const { basename } = (envConfig as { basename?: string });
    window.location.replace(basename ? `/${basename}/` : '/');
    return;
  }
  window.history.back();
}

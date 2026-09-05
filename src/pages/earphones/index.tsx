import { useEffect } from 'react';
import { history } from 'ice';
import i18n from '@/i18n/i18next-config';

/** 兼容旧路径 `/earphones`，重定向到耳机控制主页 */
const EARPHONES_CONTROL_PATH = '/earphones/e02-control';

export function pageConfig() {
  return {
    title: i18n.t('pageTitle', { ns: 'message-earphones' }),
  };
}

export default function EarphonesIndexRedirect() {
  useEffect(() => {
    history?.replace(EARPHONES_CONTROL_PATH);
  }, []);

  return null;
}

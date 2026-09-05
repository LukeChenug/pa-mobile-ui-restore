import envConfig from './env';
import { getRootPathName } from './utils';

console.log('envConfig', envConfig);

export const phoneRegex = /^1[3-9]\d{9}$/;

export const getEnv = (): string | undefined => {
  return envConfig.env;
};

export const getOssUriPrefix = (): string => {
  const env = getEnv();
  // 本地调试静态资源时打开下面这一行
  // if (env === 'local') return 'http://localhost:3333';
  return envConfig?.staticUriPrefix;
};

export const LOCALE_COOKIE_NAME = 'locale';

const rootName = getRootPathName();

export const loginPath = `/${rootName}/user/login`;
export const homePath = `/${rootName}/homepage`;
export const getTokenName = (): string => {
  if (rootName === 'admin') {
    return 'token';
  } else if (location?.pathname?.startsWith(`/${rootName}/`)) {
    return `${rootName}_token`;
  }
  return 'token';
};

export const getOssApiPrefix = (): string => {
  if (rootName === 'agenthub') {
    return '/agenthub-backend-api';
  }
  return '/hojo-uiatools-user';
};

export const getUserApiPrefix = (): string => {
  if (rootName === 'agenthub') {
    return '/agenthub-backend-api';
  }
  return '/hojo-uiatools-user/uia-tools';
};

export const getPermissionApiPrefix = (): string => {
  if (rootName === 'agenthub') {
    return '/agenthub-backend-api';
  }
  return '/hojo-uiatools-user/uiatools';
};

export const MESSAGE_LINK =
  process.env.NODE_ENV === 'development'
    ? 'http://localhost:7080/dialogue/omni'
    : 'https://www.hojoai.com/admin/static/dialogue/omni/7563212700831580194';

export interface ILocalUserToken {
  userId: string;
  userToken: string;
  platformType: string;
}
export const getLocalUserToken = (): ILocalUserToken => {
  let token = {};
  try {
    token = JSON.parse(localStorage.getItem('OmniUserToken') || '{}');
  } catch (error) {}
  return token as ILocalUserToken;
};

export interface ILocalUserLocation {
  province: string;
  district: string;
  longitude: string;
  latitude: string;
}

export const getLocalUserLocation = () => {
  let userLocation = {};
  try {
    userLocation = JSON.parse(localStorage.getItem('OmniUserLocation') || '{}');
  } catch (error) {}
  return userLocation as ILocalUserLocation;
};

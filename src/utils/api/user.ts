import { http } from './index';
const basePrefix = '';
export const userLogin = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-account/tokens?userMobile={userMobile}&mobileCaptcha={mobileCaptcha}`,
    ...data,
  });
};

export const userLogout = async (data: object) => {
  return http({
    method: 'delete',
    url: `${basePrefix}/omniasst-account/tokens`,
    ...data,
  });
};

export const msgSend = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-account/mobile-captchas`,
    ...data,
  });
};

export const userInfoEdit = async (data: object) => {
  return http({
    method: 'patch',
    url: `${basePrefix}/omniasst-account/users/{userId}?patchType={patchType}`,
    ...data,
  });
};

export const userInfoGet = async (data: object) => {
  return http({
    method: 'get',
    url: `${basePrefix}/omniasst-account/users/{userId}`,
    ...data,
  });
};

export const cozeTokenGet = async (data: object) => {
  return http({
    url: `${basePrefix}/omniasst-sysagent/coze-tokens`,
    ...data,
  });
};

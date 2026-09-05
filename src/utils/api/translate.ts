import { http } from './index';
const basePrefix = '';
export const getTalksList = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-translate/v0/translation/conversations/list`,
    ...data,
  });
};

export const getTalkMessagesList = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-translate/v0/translation/conversations/messages/list`,
    ...data,
  });
};

import { http } from './index';
const basePrefix = '';
export const getMeetingsList = async (data: object) => {
  return http({
    method: 'post',
    url: `${basePrefix}/omniasst-meeting/v0/meeting/list`,
    headers: {
      'Content-Type': 'application/json',
    },
    ...data,
  });
};

export const getMeetingDetail = async (data: any) => {
  console.log(data);
  return http({
    method: 'get',
    url: `${basePrefix}/omniasst-meeting/v0/meeting/{meetingId}`,
    headers: {
      'Content-Type': 'application/json',
    },
    ...data,
  });
};

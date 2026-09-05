import envConfig from '@/config/env';
import { http } from './index';
export const locationRegeo = async (data: object) => {
  return http({
    method: 'get',
    host: 'https://restapi.amap.com',
    url: `/v3/geocode/regeo?key=${envConfig.amapKey}`,
    withCredentials: false,
    ...data,
  });
};

import envConfig from '@/config/env';
import { http } from './index';

// 获取oss token
export const getOssUploadUri = async (data: object) => {
  return http({
    method: 'get',
    url: '/omniasst-management/api/v0/storage/presign?path={path}&contentType={contentType}',
    headers: {
      'Content-Type': 'application/json',
    },
    ...data,
  });
};

// 上传oss
export const uploadOssFile = async (data: any) => {
  if (data?.host) {
    data.host = data.host.replace('http://', 'https://');
  }
  return http({
    method: 'put',
    ...data,
  });
};

// 更新oss
export const updateOssFile = async (data: object) => {
  return http({
    method: 'get',
    url: '/hojo-uiatools-user/oss/extendSign',
    ...data,
  });
};

// get Oss File
// 这里只需要传host即可
export const getOssFile = async (data: any) => {
  if (data?.host) {
    data.host = data.host.replace('http://', 'https://');
  }
  console.log('getOssFile', data.host);
  return http({
    method: 'get',
    url: '',
    withCredentials: false,
    ...data,
  });
};

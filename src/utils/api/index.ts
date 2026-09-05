import axios from 'axios';
import { getLocalUserToken, getTokenName, loginPath } from '@/config';
import Cookies from 'js-cookie';
import envConfig from '@/config/env';

// 创建axios实例
const service = axios.create();
const tokenName = getTokenName();

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    console.log('AXIOS-CONFIG', config);
    const userToken = getLocalUserToken();
    if (userToken?.userId && (config?.url?.includes('hojoai.com') || config?.url?.includes('/mock'))) {
      config.headers = {
        'X-User-Id': userToken?.userId,
        'X-User-Token': userToken?.userToken,
        'X-Platform-Type': userToken?.platformType,
        ...config.headers,
      };
    }

    return config;
  },
  (error) => {
    // 请求错误处理
    console.log(error); // for debug
    // 为了保证接口顺利执行，不做reject处理
    Promise.resolve(error);
  },
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 对响应数据做处理，例如只返回data部分
    // console.log('response', response);
    if (response?.data?.resCode === 'NOT_LOGIN') {
      // console.log('to login');
      // location.href = loginPath;
    }
    return response;
  },
  (error) => {
    console.log(`err: ${error}`); // for debug
    const requestUrl = error.config?.url || '';

    // 判断出错的请求是否是 hojoai.com
    if (requestUrl.includes('hojoai.com')) {
      if (error?.response?.status === 401) {
        // console.log('to login');
        location.href = loginPath;
      }
    }

    // 为了保证接口顺利执行，不做reject处理
    return error;
  },
);

export interface IHttp {
  method: 'get' | 'post' | 'put' | 'delete' | 'patch';
  url: string;
  host: string;
  mock: boolean;
  withCredentials: boolean;
  formData?: FormData;
  params: {
    [key: string]: any;
  };
  opts: {
    [key: string]: any;
  };
  headers: {
    [key: string]: any;
  };
}

export interface IHttpResponse<T = any> {
  code: number;
  message: string;
  data: T;
}

const hostDefault = envConfig.apiHost;

export const http = async ({
  method = 'post',
  url = '',
  mock = false,
  host = hostDefault,
  responseType = '',
  params = {},
  formData = null,
  opts = {},
  headers = {},
  timeout = 20000,
  onUploadProgress = () => {},
  withCredentials = true,
}): Promise<IHttpResponse> => {
  if (mock && opts) {
  }
  // console.log('http-params', params);
  let response = {};
  const config = {
    timeout,
    headers,
    withCredentials,
    onUploadProgress,
  };
  if (responseType) {
    config.responseType = responseType;
  }
  // console.log('config', config);
  let tempUrl = url;
  const match = tempUrl.match(/\{.*?\}/g);
  // console.log(match, opts);
  if (match) {
    match.forEach((item) => {
      const value = opts[item.slice(1, -1)]?.toString();
      if (value) tempUrl = tempUrl.replaceAll(item, value);
    });
  }

  const uri = host + tempUrl;
  if (formData) {
    response = await service[method](uri, formData, config);
  } else if (method === 'put' || method === 'post' || method === 'patch') {
    response = await service[method](uri, params, config);
  } else {
    // config.params = newParams
    response = await service[method](uri, {
      params,
      ...config,
    });
  }
  return response;
};

export default service;

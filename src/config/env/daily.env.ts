import { IConfig } from './type';

const envConfig: IConfig = {
  env: 'daily',
  title: 'Hojo Omni Conversation Demo',
  subTitle: '致力于将人工智能体验带进全球智能座舱',
  devPublicPath: 'http://localhost:3010/',
  proxyApi: 'hhttps://omni-san.hojoai.com/',
  apiHost: 'https://omni-san.hojoai.com',
  wssHost: 'wss://omni-san.hojoai.com',
  ossType: 'oss',
  ossUriHost: 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com',
  staticUriPrefix: 'https://hojo-website-daily.oss-cn-shanghai.aliyuncs.com/hojo-static',
  // staticUriPrefix: 'http://localhost:3333',
  amapKey: 'c8e05a39c195093a3acea40a60660953',
};

export default envConfig;

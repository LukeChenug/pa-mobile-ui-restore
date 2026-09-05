import { IConfig } from './type';

const envConfig: IConfig = {
  env: 'prod',
  title: 'Hojo Omni Conversation Demo',
  subTitle: '致力于将人工智能体验带进全球智能座舱',
  devPublicPath: '/',
  proxyApi: 'https://omni-pro.hojoai.com/',
  apiHost: 'https://omni-pro.hojoai.com',
  wssHost: 'wss://omni-pro.hojoai.com',
  ossType: 'oss',
  ossUriHost: 'https://hojo-website-prod.oss-cn-shanghai.aliyuncs.com',
  staticUriPrefix: 'https://hojo-website-prod.oss-cn-shanghai.aliyuncs.com/hojo-static',
  amapKey: 'c8e05a39c195093a3acea40a60660953',
};

export default envConfig;

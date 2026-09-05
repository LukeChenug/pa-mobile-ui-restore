declare global {
  interface Window {
    __MICRO_PUB_ENV?: string;
  }
}

export interface IConfig {
  env: string | undefined;
  title?: string;
  subTitle?: string;
  devPublicPath: string;
  proxyApi: string;
  apiHost: string;
  wssHost: string;
  ossType: string;
  ossUriHost: string;
  staticUriPrefix: string;
  amapKey: string;
}

import Cookies from 'js-cookie';

import { changeLanguage, defaultLocale } from '@/i18n/i18next-config';
import { LOCALE_COOKIE_NAME } from '@/config';
import { LanguagesSupported } from '@/i18n/language';

export const i18n = {
  defaultLocale,
  locales: LanguagesSupported,
} as const;

export type Locale = (typeof i18n)['locales'][number];
const FORCED_LOCALE: Locale = i18n.defaultLocale as Locale;

export const getMatchedLangName = {
  default: {
    dayjs: {
      name: 'en',
      resource: require('dayjs/locale/en'),
    },
    antd: {
      name: 'en_GB',
      resource: require('antd/locale/en_GB'),
    },
  },
  'zh-CN': {
    dayjs: {
      name: 'zh-cn',
      resource: require('dayjs/locale/zh-cn'),
    },
    antd: {
      name: 'zh_CN',
      resource: require('antd/locale/zh_CN').default,
    },
  },
  'zh-HK': {
    dayjs: {
      name: 'zh-hk',
      resource: require('dayjs/locale/zh-hk'),
    },
    antd: {
      name: 'zh_HK',
      resource: require('antd/locale/zh_HK').default,
    },
  },
  'en-US': {
    dayjs: {
      name: 'en',
      resource: require('dayjs/locale/en'),
    },
    antd: {
      name: 'en_GB',
      resource: require('antd/locale/en_GB'),
    },
  },
  'es-ES': {
    dayjs: {
      name: 'es',
      resource: require('dayjs/locale/es'),
    },
    antd: {
      name: 'es_ES',
      resource: require('antd/locale/es_ES'),
    },
  },
  'fr-FR': {
    dayjs: {
      name: 'fr',
      resource: require('dayjs/locale/fr'),
    },
    antd: {
      name: 'fr_FR',
      resource: require('antd/locale/fr_FR'),
    },
  },
  'ja-JP': {
    dayjs: {
      name: 'ja',
      resource: require('dayjs/locale/ja'),
    },
    antd: {
      name: 'ja_JP',
      resource: require('antd/locale/ja_JP'),
    },
  },
};

export const setLocaleOnClient = (locale: Locale, reloadPage = true) => {
  Cookies.set(LOCALE_COOKIE_NAME, locale);
  changeLanguage(locale);
  reloadPage && location.reload();
};

export const getLocaleOnClient = (): Locale => {
  return FORCED_LOCALE;
};

// Always reset the app locale to English on entry.
setLocaleOnClient(getLocaleOnClient(), false);

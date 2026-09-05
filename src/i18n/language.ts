import data from './languages.json';
export type Item = {
  value: number | string;
  name: string;
  example: string;
};

export type I18nText = {
  'en-US': string;
  'zh-CN': string;
  'zh-HK': string;
  'es-ES': string;
  'fr-FR': string;
  'ja-JP': string;
};

export const { languages } = data;

export const LanguagesSupported = languages.filter((item) => item.supported).map((item) => item.value);

export const getLanguage = (locale: string) => {
  if (locale === 'zh-CN' || locale === 'zh-HK') return locale.replace('-', '_');

  return LanguagesSupported[0].replace('-', '_');
};

export const NOTICE_I18N = {
  title: {
    en_US: 'Important Notice',
    zh_CN: '重要公告',
    zh_HK: '重要公告',
    es_ES: 'Aviso Importante',
    fr_FR: 'Avis Important',
    ja_JP: '重要なお知らせ',
  },
  desc: {
    en_US:
      'Our system will be unavailable from 19:00 to 24:00 UTC on August 28 for an upgrade. For questions, kindly contact our support team (support@dify.ai). We value your patience.',
    zh_CN:
      '为了有效提升数据检索能力及稳定性，Dify 将于 2023 年 8 月 29 日 03:00 至 08:00 期间进行服务升级，届时 Dify 云端版及应用将无法访问。感谢您的耐心与支持。',
    zh_HK:
      '為了有效提升資料檢索能力及穩定性，Dify 將於 2023 年 8 月 29 日 03:00 至 08:00 期間進行服務升級，屆時 Dify 雲端版及應用將無法存取。感謝您的耐心與支持。',
    es_ES:
      'Nuestro sistema no estará disponible del 19:00 al 24:00 UTC del 28 de agosto para una actualización. Para preguntas, por favor contacte a nuestro equipo de soporte (support@dify.ai). Agradecemos su paciencia.',
    fr_FR:
      'Notre système sera indisponible de 19:00 à 24:00 UTC le 28 août pour une mise à niveau. Pour toute question, veuillez contacter notre équipe de support (support@dify.ai). Nous apprécions votre patience.',
    ja_JP:
      'システムアップグレードのため、8月28日 UTC 19:00から24:00までシステムを利用できません。ご質問がございましたら、サポートチーム（support@dify.ai）までお問い合わせください。ご理解とご協力をお願いいたします。',
  },
  href: '/stuido/',
};

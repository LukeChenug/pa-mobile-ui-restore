import { isInIcestark } from '@ice/stark-app';
import * as dayjs from 'dayjs';
import type { GetProp, UploadProps } from 'antd';

export const agentUriPrefix = isInIcestark() ? '/studio/agent' : '';
export const uiStudioUriPrefix = isInIcestark() ? '/studio/agent/ui' : '';

export function uniqueArrayBy(arr, key = 'id') {
  const unique = arr.reduce((acc, current) => {
    const x = acc.find((item) => item[key] === current[key]);
    if (!x) {
      return acc.concat([current]);
    } else {
      return acc;
    }
  }, []);
  return unique;
}

export function generateUID() {
  const timestamp = Date.now().toString(36); // 将时间戳转换为36进制字符串
  const uid = 'xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });

  return `${timestamp}-${uid}`;
}

// 工具函数：将 Blob 转换为 base64
export const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

// 工具函数：将 base64 转换回 Blob
export const base64ToBlob = (base64: string): Blob => {
  const parts = base64.split(';base64,');
  const contentType = parts[0].split(':')[1];
  const raw = window.atob(parts[1]);
  const rawLength = raw.length;
  const uInt8Array = new Uint8Array(rawLength);

  for (let i = 0; i < rawLength; ++i) {
    uInt8Array[i] = raw.charCodeAt(i);
  }

  return new Blob([uInt8Array], { type: contentType });
};

export type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];
export const getBase64 = (file: FileType): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

// 将对象转换为数组
export const schemaConvertedArray = (formSchema) => {
  return Object.keys(formSchema).map((key) => {
    return {
      key: generateUID(),
      name: key, // 将键作为 name 属性
      ...formSchema[key], // 展开原始对象的内容
    };
  });
};

// 反转方法：将数组格式转换回对象格式，并将索引写入 x-index
export const reverseArrayToFormSchema = (array) => {
  const result = {};

  array.forEach((item, index) => {
    const { name, ...rest } = item; // 拆分出 name 和其他属性
    result[name] = {
      ...rest,
      'x-index': index, // 添加 x-index 表示数组中的索引
    };
  });

  return result;
};

export const isWebView = () => /com\.hojoai\.personalassistant/i.test(window.navigator.userAgent);
export const isMobile = () =>
  /Mobi|Android|iPhone|iPad|Windows Phone/i.test(window.navigator.userAgent) || window?.innerWidth < 767;

/**
 * 根据两个时间戳判断是否超过5分钟，并格式化较晚的时间（仅当超过时）
 * @param timestamp1 - 较早的时间戳（秒或毫秒）
 * @param timestamp2 - 较晚的时间戳（秒或毫秒）
 * @returns { isExceed: boolean; formattedTime: string }
 */
export const formatChatMessageTime = (
  timestamp1: number,
  timestamp2: number,
): { isExceed: boolean; formattedTime: string } => {
  const t1 = dayjs(timestamp1);
  const t2 = dayjs(timestamp2);

  const diffMinutes = Math.abs(t2.diff(t1, 'minute'));
  // 如果未超过5分钟，不格式化
  if (diffMinutes <= 5) {
    return { isExceed: false, formattedTime: '' };
  }
  // 否则，对 timestamp2 进行原有逻辑的格式化
  const now = dayjs();

  const inputDate = t2;

  // 辅助函数：判断 date 是否 >= target（按天比较）
  const isSameOrAfterDay = (date, target): boolean => {
    return date.isAfter(target, 'day') || date.isSame(target, 'day');
  };

  const todayStart = now.startOf('day');
  const yesterdayStart = todayStart.subtract(1, 'day');
  const currentWeekMonday = now.startOf('week');
  const yearStart = now.startOf('year');
  let formattedTime = '';
  if (isSameOrAfterDay(inputDate, todayStart)) {
    formattedTime = inputDate.format('HH:mm');
  } else if (isSameOrAfterDay(inputDate, yesterdayStart)) {
    formattedTime = `昨天 ${inputDate.format('HH:mm')}`;
  } else if (isSameOrAfterDay(inputDate, currentWeekMonday)) {
    const weekMap: Record<number, string> = {
      1: '周一',
      2: '周二',
      3: '周三',
      4: '周四',
      5: '周五',
      6: '周六',
      0: '周日',
    };
    const weekDayStr = weekMap[inputDate.day()] || '周日';
    formattedTime = `${weekDayStr} ${inputDate.format('HH:mm')}`;
  } else if (isSameOrAfterDay(inputDate, yearStart)) {
    formattedTime = inputDate.format('M月D日 HH:mm');
  } else {
    formattedTime = inputDate.format('YYYY年M月D日 HH:mm');
  }

  return { isExceed: true, formattedTime };
};

/**
 * 主要用于过去时间戳转换展示
 * @param timestamp - 时间戳（秒或毫秒）
 * @returns formattedTime: string
 */
export const formatFromCurrentTime = (timestamp: number): string => {
  if (!timestamp) {
    return '-';
  }
  const t1 = dayjs(Number(timestamp));

  const now = dayjs();

  const inputDate = t1;

  // 辅助函数：判断 date 是否 >= target（按天比较）
  const isSameOrAfterDay = (date, target): boolean => {
    return date.isAfter(target, 'day') || date.isSame(target, 'day');
  };

  const todayStart = now.startOf('day');
  const yesterdayStart = todayStart.subtract(1, 'day');
  const currentWeekMonday = now.startOf('week');
  const yearStart = now.startOf('year');
  let formattedTime = '';
  if (isSameOrAfterDay(inputDate, todayStart)) {
    formattedTime = `今天 ${inputDate.format('HH:mm')}`;
  } else if (isSameOrAfterDay(inputDate, yesterdayStart)) {
    formattedTime = `昨天 ${inputDate.format('HH:mm')}`;
  } else if (isSameOrAfterDay(inputDate, currentWeekMonday)) {
    const weekMap: Record<number, string> = {
      1: '周一',
      2: '周二',
      3: '周三',
      4: '周四',
      5: '周五',
      6: '周六',
      0: '周日',
    };
    const weekDayStr = weekMap[inputDate.day()] || '周日';
    formattedTime = `${weekDayStr} ${inputDate.format('HH:mm')}`;
  } else if (isSameOrAfterDay(inputDate, yearStart)) {
    formattedTime = inputDate.format('M月D日 HH:mm');
  } else {
    formattedTime = inputDate.format('YYYY年M月D日 HH:mm');
  }

  return formattedTime;
};

export function isNotEmpty(value: any): boolean {
  return value !== null && value !== undefined && value !== '';
}
export function isEmpty(value: unknown): value is null | undefined {
  return value === null || value === undefined || value === '';
}

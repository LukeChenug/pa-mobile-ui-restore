import { getOssUriPrefix } from '@/config';
import showHojoMessage from '@/components/ui/HojoMessage';

// 文件上传限制常量
export const MAX_IMAGE_COUNT = 10; // 图片最多上传数量（拍摄+相册共享）
export const MAX_FILE_COUNT = 2; // 文件最多上传数量（PDF+音频）
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 图片最大大小 10MB
export const MAX_PDF_SIZE = 10 * 1024 * 1024; // PDF最大大小 10MB
export const MAX_AUDIO_SIZE = 20 * 1024 * 1024; // 音频最大大小 150MB

/**
 * 根据文件类型获取文件类型标签
 */
export const getFileTypeLabel = (file: any): string => {
  const fileName = file.name?.toLowerCase() || '';
  const fileType = file.type?.toLowerCase() || '';

  if (
    fileType.includes('spreadsheet') ||
    fileType.includes('excel') ||
    fileName.endsWith('.xlsx') ||
    fileName.endsWith('.xls')
  ) {
    return 'Excel';
  }
  if (fileType.includes('pdf') || fileName.endsWith('.pdf')) {
    return 'PDF';
  }
  if (
    fileType.includes('word') ||
    fileType.includes('document') ||
    fileName.endsWith('.doc') ||
    fileName.endsWith('.docx')
  ) {
    return 'Word';
  }
  const knownExtensions = ['.mp3', '.wav', '.m4a', '.aac', '.flac'];
  const lastDotIndex = fileName.lastIndexOf('.');
  if (lastDotIndex !== -1) {
    const extWithDot = fileName.slice(lastDotIndex);
    const extLower = extWithDot.toLowerCase();
    if (knownExtensions.includes(extLower)) {
      return extWithDot.substring(1);
    }
  }
  if (fileType.includes('audio')) {
    return 'audio';
  }
  return '文件';
};

/**
 * 根据文件类型获取对应的图标
 */
export const getFileIcon = (file: any): string => {
  const fileName = file.name?.toLowerCase() || '';
  const fileType = file.type?.toLowerCase() || '';

  if (
    fileType.includes('spreadsheet') ||
    fileType.includes('excel') ||
    fileName.endsWith('.xlsx') ||
    fileName.endsWith('.xls')
  ) {
    return `${getOssUriPrefix()}/assets/global-img/pa/chat/file-excel.svg`;
  }
  if (fileType.includes('pdf') || fileName.endsWith('.pdf')) {
    return `${getOssUriPrefix()}/assets/global-img/pa/chat/file-pdf.svg`;
  }
  if (
    fileType.includes('word') ||
    fileType.includes('document') ||
    fileName.endsWith('.doc') ||
    fileName.endsWith('.docx')
  ) {
    return `${getOssUriPrefix()}/assets/global-img/pa/chat/file-word.svg`;
  }
  if (
    fileType.includes('audio') ||
    fileName.endsWith('.mp3') ||
    fileName.endsWith('.wav') ||
    fileName.endsWith('.m4a') ||
    fileName.endsWith('.aac') ||
    fileName.endsWith('.flac')
  ) {
    return `${getOssUriPrefix()}/assets/global-img/pa/chat/file-common.svg`;
  }
  return `${getOssUriPrefix()}/assets/global-img/pa/chat/file-common.svg`;
};

/**
 * 格式化文件大小
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const kiloByte = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const index = Math.floor(Math.log(bytes) / Math.log(kiloByte));
  return `${parseFloat((bytes / Math.pow(kiloByte, index)).toFixed(2))} ${sizes[index]}`;
};

/**
 * 处理文件大小限制检查
 */
export const checkFileSizeLimit = (file: File): boolean => {
  const maxSizeMB = MAX_IMAGE_SIZE / 1024 / 1024;
  const pdfMaxSizeMB = MAX_PDF_SIZE / 1024 / 1024;
  const audioMaxSizeMB = MAX_AUDIO_SIZE / 1024 / 1024;

  if (file.type.startsWith('image/') && file.size > MAX_IMAGE_SIZE) {
    showHojoMessage({ content: `${file.name} 文件超过${maxSizeMB}M` });
    return false;
  }
  if (file.type === 'application/pdf' && file.size > MAX_PDF_SIZE) {
    showHojoMessage({ content: `${file.name} 文件超过${pdfMaxSizeMB}M` });
    return false;
  }
  if (file.type.startsWith('audio/') && file.size > MAX_AUDIO_SIZE) {
    showHojoMessage({ content: `${file.name} 文件超过${audioMaxSizeMB}M` });
    return false;
  }
  return true;
};

/**
 * 计算各类型文件剩余可上传数量
 */
export const getRemainingCounts = (fileList: any[]) => {
  if (fileList.length === 0) {
    return {
      camera: MAX_IMAGE_COUNT,
      album: MAX_IMAGE_COUNT,
      file: MAX_FILE_COUNT,
    };
  }
  const firstFile = fileList[0];
  const firstIsImage = firstFile.type?.startsWith('image/');
  const imageFiles = fileList.filter((file) => file.type?.startsWith('image/'));
  const totalFiles = fileList.length;

  if (firstIsImage) {
    const remainingImages = Math.max(0, MAX_IMAGE_COUNT - imageFiles.length);
    return {
      camera: remainingImages,
      album: remainingImages,
      file: 0,
    };
  } else {
    const remainingFiles = Math.max(0, MAX_FILE_COUNT - totalFiles);
    return {
      camera: 0,
      album: 0,
      file: remainingFiles,
    };
  }
};

/**
 * 混排模式：图片与文件分别计数，不按“首个文件类型锁定”
 * 图片（拍摄+相册）共用 MAX_IMAGE_COUNT，文件（PDF+音频）共用 MAX_FILE_COUNT，可同时存在
 */
export const getRemainingCountsMixed = (fileList: any[]) => {
  const imageCount = fileList.filter((file) => file.type?.startsWith('image/')).length;
  const fileCount = fileList.length - imageCount;
  return {
    camera: Math.max(0, MAX_IMAGE_COUNT - imageCount),
    album: Math.max(0, MAX_IMAGE_COUNT - imageCount),
    file: Math.max(0, MAX_FILE_COUNT - fileCount),
  };
};

/**
 * 混排按总个数：限制为整体数量 maxTotal，不区分图片/文件，弹窗三项剩余数一致
 */
export const getRemainingCountsByTotal = (fileList: any[], maxTotal: number) => {
  const remaining = Math.max(0, maxTotal - fileList.length);
  return {
    camera: remaining,
    album: remaining,
    file: remaining,
  };
};

/**
 * 滚动到指定元素的最右侧
 */
export const scrollToRight = (element: HTMLElement | null) => {
  setTimeout(() => {
    if (element) {
      element.scrollLeft = element.scrollWidth;
    }
  }, 100);
};

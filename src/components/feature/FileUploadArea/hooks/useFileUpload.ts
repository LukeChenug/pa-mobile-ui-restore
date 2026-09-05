import { useState, useRef, useEffect } from 'react';
import { uploadFileToOss } from '@/utils/oss';
import showHojoMessage from '@/components/ui/HojoMessage';
import {
  MAX_IMAGE_SIZE,
  MAX_PDF_SIZE,
  MAX_AUDIO_SIZE,
  checkFileSizeLimit,
  getRemainingCounts,
  getRemainingCountsMixed,
  getRemainingCountsByTotal,
  scrollToRight,
} from '../utils';

export interface FileItem {
  uid: string;
  name: string;
  status: 'uploading' | 'done' | 'error';
  percent: number;
  size: number;
  type: string;
  originFileObj: File;
  url?: string;
  thumbUrl?: string;
}

interface UseFileUploadProps {
  onFilesChange?: (files: FileItem[]) => void;
  /** 混排模式：图片与文件分别计数，不按首个文件类型锁定，弹窗始终可二次选择拍摄/相册/文件 */
  mixedMode?: boolean;
  /** 混排按总个数：限制为整体数量（与 mixedMode 同时使用时优先于分类型计数） */
  maxTotalCount?: number;
  /** 初始文件列表（如从服务端回显） */
  initialFileList?: FileItem[];
}

export const useFileUpload = ({
  onFilesChange,
  mixedMode = false,
  maxTotalCount,
  initialFileList,
}: UseFileUploadProps = {}) => {
  const [fileList, setFileList] = useState<FileItem[]>(initialFileList ?? []);
  const fileAreaRef = useRef<HTMLDivElement>(null);

  const getRemaining =
    maxTotalCount != null
      ? () => getRemainingCountsByTotal(fileList, maxTotalCount)
      : mixedMode
        ? () => getRemainingCountsMixed(fileList)
        : () => getRemainingCounts(fileList);

  // 在 effect 中通知父组件，避免在 render/setState 更新函数中调用导致 React 警告
  useEffect(() => {
    onFilesChange?.(fileList);
  }, [fileList, onFilesChange]);

  const updateFileList = (updater: (prev: FileItem[]) => FileItem[]) => {
    setFileList(updater);
  };

  const handleFilesUpload = (files: File[], type: 'camera' | 'album' | 'file') => {
    const remainingCounts = getRemaining();
    let allowedCount = 0;

    if (type === 'camera' || type === 'album') {
      allowedCount = remainingCounts.album;
    } else {
      allowedCount = remainingCounts.file;
    }

    if (allowedCount === 0) {
      showHojoMessage({ content: '已达到最大上传数量限制' });
      return;
    }

    const filesToUpload = files.slice(0, allowedCount);
    const validFiles: File[] = [];
    for (const file of filesToUpload) {
      if (checkFileSizeLimit(file)) {
        validFiles.push(file);
      }
    }

    if (validFiles.length === 0) {
      return;
    }

    if (files.length > allowedCount) {
      const fileType = type === 'file' ? '文件' : '图片';
      showHojoMessage({ content: `最多只能选择${allowedCount}个${fileType}，已自动截取前${allowedCount}个` });
    }

    const newFiles: FileItem[] = validFiles.map((file) => ({
      uid: `${Date.now()}_${Math.random()}`,
      name: file.name,
      status: 'uploading',
      percent: 0,
      size: file.size,
      type: file.type,
      originFileObj: file,
    }));

    updateFileList((prev) => [...prev, ...newFiles]);
    scrollToRight(fileAreaRef.current);

    newFiles.forEach((fileItem, index) => {
      const isImage = fileItem.type?.startsWith('image/');
      const existingImageCount = fileList.filter((item) => item.type?.startsWith('image/')).length;
      const currentBatchImageIndex =
        newFiles.slice(0, index + 1).filter((item) => item.type?.startsWith('image/')).length - 1;
      const currentImageIndex = existingImageCount + currentBatchImageIndex;
      const imageStyle = isImage && currentImageIndex === 0 ? 'image/resize,w_400,h_400' : undefined;

      uploadFileToOss({
        file: fileItem.originFileObj,
        imageStyle,
        onProgress: (progress) => {
          updateFileList((prev) =>
            prev.map((item) => (item.uid === fileItem.uid ? { ...item, percent: progress.percent } : item)),
          );
        },
        onSuccess: (res) => {
          updateFileList((prev) =>
            prev.map((item) => {
              if (item.uid === fileItem.uid) {
                return { ...item, status: 'done', url: res?.data?.getUrl, thumbUrl: res?.data?.resizeUrl };
              }
              return item;
            }),
          );
        },
        onError: (err) => {
          console.error('文件上传失败:', err);
          const isImageFile = fileItem.type?.startsWith('image/');
          const errorMessage = isImageFile ? '图片上传失败' : '文件上传失败';
          showHojoMessage({ content: errorMessage });
          updateFileList((prev) => prev.filter((item) => item.uid !== fileItem.uid));
        },
      });
    });
  };

  const handleCameraUpload = () => {
    const remainingCounts = getRemaining();
    const maxSizeKB = MAX_IMAGE_SIZE / 1024;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = `image/*,datacount/${remainingCounts.camera},datasize/${maxSizeKB}`;
    input.capture = 'environment';
    input.multiple = false;
    input.onchange = (event: any) => {
      const files = Array.from(event.target.files || []) as File[];
      handleFilesUpload(files, 'camera');
    };
    input.click();
  };

  const handleAlbumUpload = () => {
    const remainingCounts = getRemaining();
    const maxSizeKB = MAX_IMAGE_SIZE / 1024;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = `image/*,datacount/${remainingCounts.album},datasize/${maxSizeKB}`;
    input.multiple = true;
    input.onchange = (event: any) => {
      const files = Array.from(event.target.files || []) as File[];
      handleFilesUpload(files, 'album');
    };
    input.click();
  };

  const handleFileUpload = () => {
    const remainingCounts = getRemaining();
    const maxSizeKB = Math.max(MAX_PDF_SIZE, MAX_AUDIO_SIZE) / 1024;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = `.pdf,audio/wav,.wav,datacount/${remainingCounts.file},datasize/${maxSizeKB}`;
    input.multiple = true;
    input.onchange = (event: any) => {
      const files = Array.from(event.target.files || []) as File[];
      handleFilesUpload(files, 'file');
    };
    input.click();
  };

  const removeFile = (file: FileItem) => {
    updateFileList((prev) => prev.filter((item) => item.uid !== file.uid));
  };

  const clearFiles = () => {
    updateFileList(() => []);
  };

  const setFiles = (files: FileItem[]) => {
    updateFileList(() => files);
  };

  return {
    fileList,
    fileAreaRef,
    handleCameraUpload,
    handleAlbumUpload,
    handleFileUpload,
    removeFile,
    clearFiles,
    setFiles,
    getRemainingCounts: getRemaining,
  };
};

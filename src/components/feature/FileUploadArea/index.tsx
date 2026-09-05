import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import { getOssUriPrefix } from '@/config';
import FileUploadPopup from '@/components/feature/FileUploadPopup';
import { useFileUpload } from './hooks/useFileUpload';
import { getFileTypeLabel, getFileIcon, formatFileSize, MAX_IMAGE_COUNT } from './utils';
import styles from './index.module.less';

export type { FileItem } from './hooks/useFileUpload';
export { useFileUpload } from './hooks/useFileUpload';

export interface IFileUploadAreaRef {
  clearFiles: () => void;
  fileAreaRef: React.RefObject<HTMLDivElement | null>;
  openPopup: () => void;
  getRemainingCounts: () => { camera: number; album: number; file: number };
  setFiles: (files: import('./hooks/useFileUpload').FileItem[]) => void;
}

export interface IFileUploadAreaProps {
  /** 文件列表变化时回调，便于父组件同步 fileList 用于发送等 */
  onFilesChange?: (files: import('./hooks/useFileUpload').FileItem[]) => void;
}

const FileUploadArea = forwardRef<IFileUploadAreaRef, IFileUploadAreaProps>(({ onFilesChange }, ref) => {
  const [popupVisible, setPopupVisible] = React.useState(false);
  const {
    fileList,
    fileAreaRef,
    handleCameraUpload,
    handleAlbumUpload,
    handleFileUpload,
    removeFile,
    clearFiles,
    setFiles,
    getRemainingCounts,
  } = useFileUpload({ onFilesChange });

  useImperativeHandle(ref, () => ({
    clearFiles,
    fileAreaRef,
    openPopup: () => setPopupVisible(true),
    getRemainingCounts,
    setFiles,
  }));

  const prevFileCountRef = useRef<number>(0);

  useEffect(() => {
    const currentCount = fileList.length;
    const prevCount = prevFileCountRef.current;
    if (fileAreaRef.current && currentCount > prevCount && currentCount > 0) {
      setTimeout(() => {
        if (fileAreaRef.current) {
          fileAreaRef.current.scrollTo({
            left: fileAreaRef.current.scrollWidth,
            behavior: 'smooth',
          });
        }
      }, 100);
    }
    prevFileCountRef.current = currentCount;
  }, [fileList.length, fileAreaRef]);

  const handleClosePopup = () => setPopupVisible(false);

  const onUploadMore = () => {
    const firstFile = fileList[0];
    const isImageMode = firstFile?.type?.startsWith('image/');
    if (isImageMode) {
      handleAlbumUpload();
    } else {
      handleFileUpload();
    }
  };

  const remainingCounts = getRemainingCounts();
  const firstFile = fileList[0];
  const isImageMode = firstFile?.type?.startsWith('image/');
  const canUploadMore = (isImageMode && remainingCounts.album > 0) || (!isImageMode && remainingCounts.file > 0);

  return (
    <>
      <FileUploadPopup
        visible={popupVisible}
        onClose={handleClosePopup}
        onSelectCamera={handleCameraUpload}
        onSelectAlbum={handleAlbumUpload}
        onSelectFile={handleFileUpload}
        remainingCounts={remainingCounts}
      />

      {fileList.length > 0 && (
        <div className={styles.fileArea} ref={fileAreaRef}>
          <div className={styles.flieList}>
            {fileList.map((fileItem) => {
              const isImage = fileItem.type?.startsWith('image/');
              // progress.percent 为 0-100
              const percent = `${Math.round((fileItem?.percent || 0) / (fileItem?.size || 1))}%`;

              if (isImage) {
                return (
                  <div key={fileItem?.uid} className={styles.imageItemBox}>
                    <img
                      src={fileItem?.url || URL.createObjectURL(fileItem.originFileObj)}
                      alt={fileItem?.name}
                      className={styles.imagePreview}
                    />
                    <div className={styles.removeIcon} onClick={() => removeFile(fileItem)}>
                      <HojoRemoteSvgIcon
                        url={`${getOssUriPrefix()}/assets/global-img/pa/chat/file-delete.svg`}
                        style={{ fontSize: 20 }}
                      />
                    </div>
                  </div>
                );
              }
              return (
                <div className={styles.fileItemContent} key={fileItem?.uid}>
                  <div className={styles.removeIcon} onClick={() => removeFile(fileItem)}>
                    <HojoRemoteSvgIcon
                      url={`${getOssUriPrefix()}/assets/global-img/pa/chat/file-delete.svg`}
                      style={{ fontSize: 20 }}
                    />
                  </div>
                  <div className={`${styles.fileItemBox} ${styles[fileItem?.status || 'done']}`}>
                    <div className={styles.fileContent}>
                      <div className={styles.fileIcon}>
                        <HojoRemoteSvgIcon url={getFileIcon(fileItem)} style={{ fontSize: 24 }} />
                      </div>
                      <div className={styles.fileInfo}>
                        <div className={styles.fileName}>{fileItem?.name || '-'}</div>
                        <div className={styles.fileSize}>
                          {fileItem?.status === 'done' &&
                            `${getFileTypeLabel(fileItem)} | ${formatFileSize(fileItem?.size)}`}
                          {fileItem?.status === 'uploading' && `上传中 ${percent}`}
                          {fileItem?.status === 'error' && '上传失败'}
                        </div>
                      </div>
                    </div>
                    <div
                      className={styles.progressBackground}
                      style={{ '--upload-progress': `${percent}` } as React.CSSProperties}
                    />
                  </div>
                </div>
              );
            })}
            {canUploadMore && (
              <div className={styles.uploadButton} onClick={onUploadMore}>
                <HojoRemoteSvgIcon
                  url={`${getOssUriPrefix()}/assets/global-img/pa/chat/file-add.svg`}
                  className={styles.uploadIcon}
                  style={{ fontSize: 24 }}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
});

FileUploadArea.displayName = 'FileUploadArea';

export { MAX_IMAGE_COUNT };
export default FileUploadArea;

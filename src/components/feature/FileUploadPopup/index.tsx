import React from 'react';
import HojoPopup from '@/components/ui/HojoPopup';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import { getOssUriPrefix } from '@/config';
import s from './index.module.less';

const DEFAULT_TIPS = '* 图片最多上传10张，文件最多2个';

export interface IFileUploadPopupProps {
  visible: boolean;
  onClose: () => void;
  onSelectCamera: () => void;
  onSelectAlbum: () => void;
  onSelectFile: () => void;
  remainingCounts: {
    camera: number;
    album: number;
    file: number;
  };
  /** 自定义提示文案，默认为「图片最多上传10张，文件最多2个」 */
  tips?: string;
  /** 与 HojoPopup 一致：挂到局部容器时传入 getContainer 即可 */
  getContainer?: HTMLElement | (() => HTMLElement | null) | null;
}

const FileUploadPopup: React.FC<IFileUploadPopupProps> = ({
  visible,
  onClose,
  onSelectCamera,
  onSelectAlbum,
  onSelectFile,
  remainingCounts,
  tips = DEFAULT_TIPS,
  getContainer,
}) => {
  const uploadOptions = [
    {
      key: 'camera',
      label: '拍摄',
      icon: `${getOssUriPrefix()}/assets/global-img/pa/chat/file-camera.svg`,
      onClick: onSelectCamera,
      disabled: remainingCounts.camera === 0,
    },
    {
      key: 'album',
      label: '相册',
      icon: `${getOssUriPrefix()}/assets/global-img/pa/chat/file-album.svg`,
      onClick: onSelectAlbum,
      disabled: remainingCounts.album === 0,
    },
    {
      key: 'file',
      label: '文件',
      icon: `${getOssUriPrefix()}/assets/global-img/pa/chat/file-folder.svg`,
      onClick: onSelectFile,
      disabled: remainingCounts.file === 0,
    },
  ];

  return (
    <HojoPopup
      visible={visible}
      showHeader={false}
      onClose={onClose}
      title=""
      className={s.popupContainer}
      getContainer={getContainer}
    >
      <div className={`${s.tips} cnBodyS`}>{tips}</div>
      <div className={s.container}>
        {uploadOptions.map((option) => (
          <button
            key={option.key}
            className={`${s.uploadOption} ${option.disabled ? s.disabled : ''}`}
            onClick={() => {
              if (!option.disabled) {
                option.onClick();
                onClose();
              }
            }}
            disabled={option.disabled}
          >
            <div className={s.iconWrapper}>
              <HojoRemoteSvgIcon url={option.icon} style={{ fontSize: 24 }} />
            </div>
            <span className={`${s.label} cnBodyM`}>{option.label}</span>
          </button>
        ))}
      </div>
    </HojoPopup>
  );
};

export default FileUploadPopup;

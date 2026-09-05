import React from 'react';
import styles from './index.module.less';
import { getOssUriPrefix } from '@/config';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import envConfig from '@/config/env';

export interface IHojoHeaderProps {
  theme?: 'light' | 'dark';
  title?: React.ReactNode;
  onBack?: () => void;
  className?: string;
  rightContent?: React.ReactNode;
  backgroundColor?: string;
  backIcon?: string;
  /** 自定义返回按钮内展示（不传则使用远程 SVG 箭头，依赖网络加载） */
  backContent?: React.ReactNode;
  style?: React.CSSProperties;
  showBack?: boolean;
  /** 标题排版类名，默认 cnHeadlineMsStrong */
  titleClassName?: string;
}

export const HOJO_HEADER_ID = 'hojo-header';

const HojoHeader: React.FC<IHojoHeaderProps> = ({
  theme = 'light',
  title,
  onBack,
  className,
  rightContent,
  backgroundColor = 'var(--background)',
  backIcon,
  backContent,
  style,
  showBack = true,
  titleClassName = 'cnHeadlineMsStrong',
}) => {
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (window.history.length <= 1) {
      console.log('新开标签页无历史记录，直接替换到首页');
      localStorage.removeItem('OmniConversationId');
      const { basename } = (envConfig as { basename?: string });
      window.location.replace(basename ? `/${basename}/` : '/');
    } else {
      console.log('有历史记录，返回上一页');
      window.history.back?.();
    }
  };

  const backIconUrl = backIcon || `${getOssUriPrefix()}/assets/global-img/pa/header-back-arrow.svg`;

  return (
    <div
      id={HOJO_HEADER_ID}
      className={`${styles.hojoHeader} ${className || ''}`}
      style={{ backgroundColor, ...style }}
    >
      {showBack && (
        <button type="button" className={styles.backButton} onClick={handleBack}>
          {backContent ?? (
            <HojoRemoteSvgIcon
              url={backIconUrl}
              style={{ fontSize: 24 }}
              color={`${theme === 'dark' ? 'var(--icon-inverse-var)' : 'var(--icon-primary)'}`}
            />
          )}
        </button>
      )}
      {title && <h1 className={`${titleClassName} ${styles.title}`}>{title}</h1>}
      {rightContent ? (
        <div className={styles.rightContent}>{rightContent}</div>
      ) : (
        <div className={styles.placeholder} />
      )}
    </div>
  );
};

export default HojoHeader;

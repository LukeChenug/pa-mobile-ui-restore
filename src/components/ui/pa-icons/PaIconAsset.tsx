import React from 'react';
import { getPaIconAssetSrc } from './utils';

export interface IPaIconAssetProps {
  /** public/assets 下相对路径，如 my/icon-space-24px.svg */
  path: string;
  size?: number;
  className?: string;
  alt?: string;
  style?: React.CSSProperties;
}

/** 渲染仓库内已落盘的 PA SVG 图标（自包含资源，禁止传 localhost） */
const PaIconAsset: React.FC<IPaIconAssetProps> = ({ path, size = 24, className, alt = '', style }) => (
  <img
    src={getPaIconAssetSrc(path)}
    alt={alt}
    width={size}
    height={size}
    className={className}
    style={{ objectFit: 'contain', flexShrink: 0, ...style }}
    decoding="async"
  />
);

export default PaIconAsset;

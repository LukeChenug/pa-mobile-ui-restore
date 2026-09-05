import React, { useState, useEffect, memo, useMemo } from 'react';
import Icon from '@ant-design/icons';

const svgCache = new Map();

interface IHojoRemoteSvgIconProps {
  url: string;
  color?: string;
  fill?: string;
  svgProps?: Record<string, any>;
  [key: string]: any;
}

const HojoRemoteSvgIcon: React.FC<IHojoRemoteSvgIconProps> = ({ url, color = '', fill = 'none', svgProps, ...props }) => {
  const [svgContent, setSvgContent] = useState<string | null>(null);
  const [viewBox, setViewBox] = useState('0 0 1024 1024');

  useEffect(() => {
    const cacheKey = color ? `${url}::color` : url;

    if (svgCache.has(cacheKey)) {
      const cached = svgCache.get(cacheKey);
      setSvgContent(cached.content);
      setViewBox(cached.viewBox);
      return;
    }

    fetch(url)
      .then((response) => response.text())
      .then((data) => {
        const parser = new DOMParser();
        const svgDoc = parser.parseFromString(data, 'image/svg+xml');
        const svgElement = svgDoc.querySelector('svg');

        if (svgElement) {
          const originalViewBox = svgElement.getAttribute('viewBox');
          if (originalViewBox) {
            setViewBox(originalViewBox);
          }

          let { innerHTML } = svgElement;

          if (color) {
            innerHTML = innerHTML.replace(/fill="[^"]*"/g, '');
            innerHTML = innerHTML.replace(/stroke="[^"]*"/g, '');
          }
          svgCache.set(cacheKey, {
            content: innerHTML,
            viewBox: originalViewBox,
          });

          setSvgContent(innerHTML);
        }
      })
      .catch((error) => {
        console.error('Failed to load SVG:', error);
      });
  }, [url, color]);

  // 使用 useMemo 缓存 SvgComponent，避免每次都创建新函数
  const SvgComponent = useMemo(() => {
    return () => (
      <svg
        viewBox={viewBox}
        width="1em"
        height="1em"
        fill="currentColor" // 使用 currentColor 继承文字颜色
        {...(fill && { fill: fill })} // 如果传入了 fill 属性则使用
        {...(color && { fill: color })} // 如果传入了 color 属性则使用
        {...svgProps}
      >
        <g dangerouslySetInnerHTML={{ __html: svgContent || '' }} />
      </svg>
    );
  }, [viewBox, svgContent, fill, color, svgProps]);

  return svgContent ? <Icon component={SvgComponent} {...props} /> : null;
};

export default memo(HojoRemoteSvgIcon);

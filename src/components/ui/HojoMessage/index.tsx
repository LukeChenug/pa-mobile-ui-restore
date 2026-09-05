import React from 'react';
import { message } from 'antd';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import { getOssUriPrefix } from '@/config';

type AntdMessageOpenConfig = Parameters<typeof message.open>[0];

export interface IHojoMessageOptions
  extends Omit<AntdMessageOpenConfig, 'content' | 'type' | 'icon'> {
  content: React.ReactNode;
  /** 是否展示左侧图标；为 true 且未传 `icon` 时使用默认警告 Remote SVG */
  showIcon?: boolean;
  /** 自定义左侧图标（如 Ant Design Icon）；`showIcon` 为 true 时生效；不传则用默认警告图 */
  icon?: React.ReactNode;
}

function defaultWarningIcon() {
  return (
    <HojoRemoteSvgIcon
      url={`${getOssUriPrefix()}/assets/img/pa/warning.svg`}
      style={{ fontSize: 16, marginRight: 8 }}
    />
  );
}

export function showHojoMessage({
  content,
  showIcon = true,
  icon,
  className,
  ...rest
}: IHojoMessageOptions) {
  message.config({
    top: 50,
  });

  const leadingIcon = !showIcon ? null : icon !== undefined ? icon : defaultWarningIcon();
  const mergedClassName = ['customMessageWrapper', className].filter(Boolean).join(' ');

  message.open({
    ...rest,
    className: mergedClassName,
    content: (
      <div className="customMessage">
        {leadingIcon}
        {content}
      </div>
    ),
  });
}

export default showHojoMessage;

import React, { type ElementType, type ReactNode } from 'react';
import classNames from 'classnames';
import s from './ui-component-doc.module.less';

export type UiComponentPreviewCardVariant = 'default' | 'centered' | 'flush';

export interface UiComponentPreviewCardProps {
  children: ReactNode;
  className?: string;
  variant?: UiComponentPreviewCardVariant;
  as?: ElementType;
}

const VARIANT_CLASS: Record<UiComponentPreviewCardVariant, string> = {
  default: s.previewCard,
  centered: s.previewCardCentered,
  flush: s.previewCardFlush,
};

/** 组件库演示区统一预览容器（白底 + 描边 + 圆角，对齐 CalendarKit） */
export default function UiComponentPreviewCard({
  children,
  className,
  variant = 'default',
  as: Tag = 'article',
}: UiComponentPreviewCardProps) {
  return <Tag className={classNames(VARIANT_CLASS[variant], className)}>{children}</Tag>;
}

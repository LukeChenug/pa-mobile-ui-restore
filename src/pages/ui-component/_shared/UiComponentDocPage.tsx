import React, { type ReactNode } from 'react';
import s from './ui-component-doc.module.less';

export interface UiComponentDocPageProps {
  title: string;
  description?: ReactNode;
  headerActions?: ReactNode;
  children: ReactNode;
}

/**
 * UI 组件库演示页统一布局：1440 工作台内 max-width 1200 内容区 + 文档 Header。
 * 调整结构请改 _shared，勿在各 demo 页重复写 container / hero。
 */
export default function UiComponentDocPage({
  title,
  description,
  headerActions,
  children,
}: UiComponentDocPageProps) {
  return (
    <div className={s.container} data-theme="light">
      <div className={s.content}>
        <header className={s.docHeader}>
          <div className={s.heroRow}>
            <div className={s.heroText}>
              <h1 className={`cnHeadlineMStrong ${s.heroTitle}`}>{title}</h1>
              {description ? <div className={`cnBodyL ${s.heroDesc}`}>{description}</div> : null}
            </div>
            {headerActions ? <div className={s.headerActions}>{headerActions}</div> : null}
          </div>
        </header>
        <div className={s.body}>{children}</div>
      </div>
    </div>
  );
}

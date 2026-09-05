import React, { useState } from 'react';
import HojoHeader from '@/components/ui/HojoHeader';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'HojoHeader 示例',
  };
}

const CommonHeaderDemo: React.FC = () => {
  const [backLog, setBackLog] = useState<string[]>([]);

  const handleBack = () => {
    setBackLog((prev) => [...prev, `点击返回 at ${new Date().toLocaleTimeString()}`]);
  };

  return (
    <UiComponentDocPage
      title="HojoHeader"
      description="移动端页头：theme、title、onBack、rightContent、backgroundColor、backIcon。"
    >
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>基础用法</h2>
        <p className={`cnBodyM ${s.description}`}>
          theme、title、onBack、rightContent、backgroundColor、backIcon
        </p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">默认浅色主题 (theme=light)</span>
            <div className={s.headerWrap}>
              <HojoHeader title="页面标题" onBack={handleBack} />
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">深色主题 (theme=dark)</span>
            <div className={s.headerWrapDark}>
              <HojoHeader
                theme="dark"
                title="深色标题"
                onBack={handleBack}
                backgroundColor="var(--container-bp-default)"
              />
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">带右侧内容 (rightContent)</span>
            <div className={s.headerWrap}>
              <HojoHeader
                title="带右侧"
                onBack={handleBack}
                rightContent={<span className="cnBodyM">完成</span>}
              />
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">自定义背景色 (backgroundColor)</span>
            <div className={s.headerWrap}>
              <HojoHeader
                title="自定义背景"
                onBack={handleBack}
                backgroundColor="var(--container-tertiary)"
              />
            </div>
          </div>

          {backLog.length > 0 && (
            <div className={s.demoItem}>
              <span className="cnBodyS">返回回调记录：</span>
              <ul className={s.logList}>
                {backLog.map((msg, i) => (
                  <li key={i} className="cnBodyS">{msg}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </UiComponentDocPage>
  );
};

export default CommonHeaderDemo;

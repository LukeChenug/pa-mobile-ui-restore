import React from 'react';
import HojoAddVoiceprintCard from '@/components/ui/HojoAddVoiceprintCard';
import HojoMobileCard from '@/components/ui/HojoMobileCard';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'HojoMobileCard',
  };
}

const MobileCardDemo: React.FC = () => {
  return (
    <UiComponentDocPage
      title="HojoMobileCard"
      description="移动端卡片容器，支持 content / full 宽度与自定义 children。"
    >
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>基础用法</h2>
        <p className={`cnBodyM ${s.description}`}>
          默认 maxWidth=&quot;content&quot;：与设计稿内容区卡片同宽（362），水平居中；children 完全自定义。
        </p>
        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">纯文案</span>
            <div className={s.narrowShell}>
              <HojoMobileCard as="section">
                <p className="cnBodyM" style={{ margin: 0, color: 'var(--text-primary)' }}>
                  任意插槽内容：列表、表单、图文等。
                </p>
              </HojoMobileCard>
            </div>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <h2 className={sectionTitleClass()}>maxWidth=&quot;full&quot;</h2>
        <p className={`cnBodyM ${s.description}`}>在已限制宽度的父级（如按钮、栅格）内占满宽度，不再额外 max-width。</p>
        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">父级 362px 虚线框内 full</span>
            <div className={s.fullShell}>
              <HojoMobileCard maxWidth="full">
                <p className="cnBodyS" style={{ margin: 0, color: 'var(--text-secondary)' }}>
                  与「我的声纹」列表卡片同一套描边与内边距。
                </p>
              </HojoMobileCard>
            </div>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <h2 className={sectionTitleClass()}>组合示例</h2>
        <p className={`cnBodyM ${s.description}`}>行布局 + 分割线，与会议声纹信息卡结构类似。</p>
        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">多行内容</span>
            <div className={s.narrowShell}>
              <HojoMobileCard as="section">
                <div className={s.demoRow}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-elements-xs)' }}>
                    <div className={s.demoAvatar} aria-hidden />
                    <span className="cnHeadlineXsStrong">演示标题</span>
                  </div>
                  <span className="cnBodyS" style={{ color: 'var(--text-secondary)' }}>
                    操作
                  </span>
                </div>
                <div
                  style={{
                    width: '100%',
                    margin: 'var(--space-elements-m) 0',
                    borderTop: '1px solid var(--divider-list)',
                  }}
                  aria-hidden
                />
                <div className={s.demoRow}>
                  <div className={s.demoMeta}>
                    <span className="cnHeadlineXxsStrong">副标题</span>
                    <span className="cnBodyS" style={{ color: 'var(--text-secondary)' }}>
                      说明文案
                    </span>
                  </div>
                  <span className="cnHeadlineXsStrong">值</span>
                </div>
              </HojoMobileCard>
            </div>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <h2 className={sectionTitleClass()}>HojoAddVoiceprintCard</h2>
        <p className={`cnBodyM ${s.description}`}>业务卡片基于 HojoMobileCard 实现，仅定制内部图标与标题。</p>
        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">添加声纹入口样式</span>
            <div className={s.fullShell}>
              <button
                type="button"
                style={{
                  width: '100%',
                  padding: 0,
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  font: 'inherit',
                  boxShadow: 'none',
                  filter: 'none',
                }}
              >
                <HojoAddVoiceprintCard title="添加我的声纹" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </UiComponentDocPage>
  );
};

export default MobileCardDemo;

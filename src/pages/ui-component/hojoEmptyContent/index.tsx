import React from 'react';
import { useTranslation } from 'react-i18next';
import HojoEmptyContent, { HOJO_EMPTY_NO_TRANSCRIPT_SVG } from '@/components/ui/HojoEmptyContent';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'HojoEmptyContent 示例',
  };
}

const CustomEmptyContentDemo: React.FC = () => {
  const { t } = useTranslation('custom-empty-content');

  return (
    <UiComponentDocPage title="HojoEmptyContent" description="空状态展示组件，支持自定义图标、标题与描述。">
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>基础用法</h2>
        <p className={`cnBodyM ${s.description}`}>
          svgSrc、title、style；父级需有定位或高度以便居中
        </p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">默认（暂无内容）</span>
            <div className={s.emptyWrap}>
              <HojoEmptyContent />
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">自定义 title</span>
            <div className={s.emptyWrap}>
              <HojoEmptyContent title="暂无记录" />
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">自定义 title：搜索无结果</span>
            <div className={s.emptyWrap}>
              <HojoEmptyContent title="搜索无结果" />
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">无转写内容（svgSrc + noTranscriptTitle）</span>
            <div className={s.emptyWrap}>
              <HojoEmptyContent svgSrc={HOJO_EMPTY_NO_TRANSCRIPT_SVG} title={t('noTranscriptTitle')} />
            </div>
          </div>
        </div>
      </div>
    </UiComponentDocPage>
  );
};

export default CustomEmptyContentDemo;

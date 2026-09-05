import React from 'react';
import { useTranslation } from 'react-i18next';
import s from './index.module.less';

const DEFAULT_EMPTY_SVG = '/assets/my/empty-84px.svg';

/** 会议录音「无原文转写」插图，与 i18n `custom-empty-content.noTranscriptTitle` 搭配使用 */
export const HOJO_EMPTY_NO_TRANSCRIPT_SVG = '/assets/empty/record-no-transcript-80.svg';

export interface IHojoEmptyContentProps {
  svgSrc?: string;
  title?: string;
  style?: React.CSSProperties;
  /** 在父级定位容器内垂直居中（默认）或距容器顶部 fromTopInset */
  verticalAlign?: 'center' | 'fromTop';
  /** verticalAlign 为 fromTop 时距容器顶部距离（px），默认 100 */
  fromTopInset?: number;
}

const HojoEmptyContent: React.FC<IHojoEmptyContentProps> = ({
  svgSrc = DEFAULT_EMPTY_SVG,
  title,
  style = {},
  verticalAlign = 'center',
  fromTopInset = 100,
}) => {
  const { t } = useTranslation('custom-empty-content');
  const label = title ?? t('defaultTitle');

  const rootClass = [s.empty, verticalAlign === 'fromTop' ? s.emptyFromTop : s.emptyCenter].join(' ');
  const mergedStyle =
    verticalAlign === 'fromTop' ? { ...style, top: fromTopInset } : style;

  return (
    <div className={rootClass} style={mergedStyle}>
      <div className={s.iconFrame} aria-hidden>
        <img src={svgSrc} alt="" className={s.illustration} />
      </div>
      <span className={`cnHeadlineXsStrong ${s.title}`}>{label}</span>
    </div>
  );
};

export default HojoEmptyContent;

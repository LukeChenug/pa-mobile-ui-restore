import classNames from 'classnames';
import s from './ui-component-doc.module.less';

/** 组件库模块标题：cnHeadlineMsStrong + 20px（对齐 CalendarKit section） */
export function sectionTitleClass(extra?: string) {
  return classNames('cnHeadlineMsStrong', s.sectionTitle, extra);
}

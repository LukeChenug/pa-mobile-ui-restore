import React, { useMemo } from 'react';
import { PaIconSettings } from '@/components/ui/pa-icons';
import HojoMobileSettingsList, { type THojoMobileSettingsListItem } from '@/components/ui/HojoMobileSettingsList';
import HojoMobileSectionDivider from '@/components/ui/HojoMobileSectionDivider';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: '设置列表组件 HojoMobileSettingsList',
  };
}

/** 统一展示设置列表各类别：纯链接、左侧图标链接、开关、单选、多选。 */
const MobileSettingsRowListDemo: React.FC = () => {
  const linkItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      { id: 'link-1', type: 'link', title: '仅标题 + 箭头' },
      { id: 'link-2', type: 'link', title: '带当前值', value: '🇨🇳 中文' },
    ],
    [],
  );

  const iconLinkItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'icon-link-1',
        type: 'icon-link',
        title: '图标 + 标题 + 箭头',
        icon: <PaIconSettings className={s.demoIcon} />,
      },
      {
        id: 'icon-link-2',
        type: 'icon-link',
        title: '图标 + 辅助文案',
        icon: <PaIconSettings className={s.demoIcon} />,
        value: '示例值',
        valueTone: 'secondary',
      },
    ],
    [],
  );

  const switchItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'switch-1',
        type: 'switch',
        title: '为你推荐',
        description: '根据你的使用情况推荐合适内容',
        checked: true,
      },
      {
        id: 'switch-2',
        type: 'switch',
        title: '参考保存的记忆',
        description: '参考历史偏好提供建议',
        checked: false,
      },
    ],
    [],
  );

  const singleSelectItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'single-1',
        type: 'single-select',
        title: 'ChatGPT 5.3',
        description: '通用能力最强，适合复杂任务',
        checked: true,
      },
      {
        id: 'single-2',
        type: 'single-select',
        title: 'Gemini 2.0 Pro',
        description: '擅长搜索研究与信息整合',
        checked: false,
      },
    ],
    [],
  );

  const multiSelectItems = useMemo<THojoMobileSettingsListItem[]>(
    () => [
      {
        id: 'multi-1',
        type: 'multi-select',
        density: 'compact',
        title: '日历时间',
        description: '显示在会议纪要中的对应名称',
        checked: true,
      },
      {
        id: 'multi-2',
        type: 'multi-select',
        density: 'compact',
        title: '产品动态',
        description: '显示在会议纪要中的对应名称',
        checked: true,
      },
    ],
    [],
  );

  return (
    <UiComponentDocPage
      title="HojoMobileSettingsList"
      description="设置列表组件：link、icon-link、开关、单选与多选等类别演示。"
    >
      <div className={s.wrap}>
      <section className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>选择列表（link）</h3>
        <p className={`cnBodyS ${s.hint}`}>用于设置入口页：标题 + 可选值 + 右箭头，左侧无固定图标位。</p>
        <div className={s.previewCard}>
          <HojoMobileSettingsList items={linkItems} />
        </div>
      </section>

      <HojoMobileSectionDivider />

      <section className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>图标链接列表（icon-link）</h3>
        <p className={`cnBodyS ${s.hint}`}>
          独立类别 <code className={s.inlineCode}>type: &apos;icon-link&apos;</code>，必填{' '}
          <code className={s.inlineCode}>icon</code>
          ，用于个人中心、带前置图标的设置项。
        </p>
        <div className={s.previewCard}>
          <HojoMobileSettingsList items={iconLinkItems} />
        </div>
      </section>

      <HojoMobileSectionDivider />

      <section className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>开关列表</h3>
        <p className={`cnBodyS ${s.hint}`}>用于通知/偏好页：标题 + 描述 + 右侧开关。</p>
        <div className={s.previewCard}>
          <HojoMobileSettingsList items={switchItems} />
        </div>
      </section>

      <HojoMobileSectionDivider />

      <section className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>单选列表</h3>
        <p className={`cnBodyS ${s.hint}`}>用于“首选模型”等单选场景。</p>
        <div className={s.previewCard}>
          <HojoMobileSettingsList items={singleSelectItems} />
        </div>
      </section>

      <HojoMobileSectionDivider />

      <section className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>多选列表</h3>
        <p className={`cnBodyS ${s.hint}`}>用于标签偏好等可多选场景。</p>
        <div className={s.previewCard}>
          <HojoMobileSettingsList items={multiSelectItems} />
        </div>
      </section>
      </div>
    </UiComponentDocPage>
  );
};

export default MobileSettingsRowListDemo;

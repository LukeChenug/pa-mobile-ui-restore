import React from 'react';
import { Button } from 'antd';
import { CheckCircleOutlined, InfoCircleOutlined } from '@ant-design/icons';
import showHojoMessage from '@/components/ui/HojoMessage';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'HojoMessage 示例',
  };
}

const HojoMessageDemo: React.FC = () => {
  return (
    <UiComponentDocPage
      title="HojoMessage"
      description={
        <>
          基于 antd <code>message.open</code> 的全局黑底提示条，样式由 <code>global.less</code> 中{' '}
          <code>.customMessageWrapper</code> / <code>.customMessage</code> 控制。实现路径：{' '}
          <code>@/components/ui/HojoMessage</code>，默认导出 <code>showHojoMessage</code>。
        </>
      }
    >
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>默认：带警告图标</div>
        <Button
          type="primary"
          onClick={() => {
            showHojoMessage({ content: <span className="cnBodyS">操作结果说明</span> });
          }}
        >
          显示提示
        </Button>
      </div>

      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>纯文案（showIcon: false）</div>
        <Button
          onClick={() => {
            showHojoMessage({
              content: <span className="cnBodyS">非错误类轻提示</span>,
              showIcon: false,
            });
          }}
        >
          无图标
        </Button>
      </div>

      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>自定义 icon（传入 ReactNode）</div>
        <div className={s.buttonRow}>
          <Button
            onClick={() => {
              showHojoMessage({
                content: <span className="cnBodyS">校验通过</span>,
                icon: <CheckCircleOutlined style={{ fontSize: 16, marginRight: 8, color: '#52c41a' }} />,
              });
            }}
          >
            成功风格图标
          </Button>
          <Button
            onClick={() => {
              showHojoMessage({
                content: <span className="cnBodyS">补充说明</span>,
                icon: <InfoCircleOutlined style={{ fontSize: 16, marginRight: 8 }} />,
              });
            }}
          >
            信息图标
          </Button>
        </div>
      </div>

      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>透传 antd 参数（如 duration）</div>
        <Button
          onClick={() => {
            showHojoMessage({
              content: <span className="cnBodyS">约 1 秒后关闭</span>,
              showIcon: false,
              duration: 1,
            });
          }}
        >
          duration: 1
        </Button>
      </div>

      <div className={s.readme}>
        <h3 className={sectionTitleClass(s.readmeTitle)}>API 摘要</h3>
        <ul className={s.readmeList}>
          <li>
            <code>content</code>：提示正文（ReactNode）
          </li>
          <li>
            <code>showIcon?</code>：默认 <code>true</code>；为 <code>false</code> 时不展示左侧图标
          </li>
          <li>
            <code>icon?</code>：自定义左侧图标；仅在 <code>showIcon !== false</code> 时渲染；不传则用 OSS 默认{' '}
            <code>warning.svg</code>
          </li>
          <li>其余字段与 <code>message.open</code> 一致（如 <code>duration</code>、<code>onClose</code> 等），类型见{' '}
            <code>IHojoMessageOptions</code>
          </li>
        </ul>
      </div>
    </UiComponentDocPage>
  );
};

export default HojoMessageDemo;

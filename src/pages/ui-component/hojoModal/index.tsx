import React, { useState } from 'react';
import { Button } from 'antd';
import HojoModal from '@/components/ui/HojoModal';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

const BASIC_SCROLL_BLOCK_COUNT = 16;

export function pageConfig() {
  return {
    title: '桌面端 HojoModal',
  };
}

function CodeBlock({ children }: { children: string }) {
  return (
    <div className={s.codeBlock}>
      <pre className="cnBodyS">{children}</pre>
    </div>
  );
}

export default function HojoModalDemo() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [sizeOpen, setSizeOpen] = useState<'small' | 'medium' | 'large' | null>(null);
  const [customFooterOpen, setCustomFooterOpen] = useState(false);
  const [noFooterOpen, setNoFooterOpen] = useState(false);
  const [twoColumnOpen, setTwoColumnOpen] = useState(false);

  const showConfirm = () => {
    HojoModal.confirm({
      title: '确认删除',
      content: '删除后无法恢复，是否继续？',
      okText: '删除',
      cancelText: '取消',
      okButtonProps: { danger: true },
      onOk: () => console.log('已确认删除'),
    });
  };

  const showInfo = () => {
    HojoModal.info({
      title: '提示',
      content: '这是一条信息提示，点击「知道了」关闭。',
      okText: '知道了',
    });
  };

  return (
    <UiComponentDocPage
      title="桌面端 HojoModal"
      description={
        <>
          <p className="cnBodyL">
            基于 Ant Design <code className={s.inlineCode}>Modal</code> 封装的桌面端弹窗组件，保留 antd
            全部交互能力（居中、遮罩点击关闭、Esc 关闭、焦点管理等）。默认底栏使用{' '}
            <code className={s.inlineCode}>HojoButton</code>，关闭图标使用{' '}
            <code className={s.inlineCode}>HojoRemoteSvgIcon</code>。
          </p>
          <p className="cnBodyL">
            组件路径：<code className={s.inlineCode}>@/components/ui/HojoModal</code>
          </p>
        </>
      }
    >
      <div className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>引入与基础用法</h3>
        <CodeBlock>{`import HojoModal from '@/components/ui/HojoModal';

const [open, setOpen] = useState(false);

<HojoModal
  open={open}
  title="标题"
  size="medium"
  onCancel={() => setOpen(false)}
  onOk={() => setOpen(false)}
  okText="确定"
  cancelText="取消"
>
  弹窗内容
</HojoModal>`}</CodeBlock>
        <div className={s.docCard}>
          <div className={s.demoRow}>
            <span className={`cnBodyS ${s.demoLabel}`}>基础弹窗</span>
            <Button type="primary" onClick={() => setBasicOpen(true)}>
              打开（含滚动示例）
            </Button>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>尺寸</h3>
        <p className={`cnBodyM ${s.description}`}>
          通过 <code className={s.inlineCode}>size</code> 预设三档宽度；也可传入 antd 原生{' '}
          <code className={s.inlineCode}>width</code> 覆盖。
        </p>
        <div className={s.docCard}>
          <table className={s.specTable}>
            <thead>
              <tr>
                <th>size</th>
                <th>宽度</th>
                <th>标题样式</th>
                <th>内边距</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <code className={s.inlineCode}>small</code>
                </td>
                <td>400px</td>
                <td>
                  <code className={s.inlineCode}>cnHeadlineCustom</code>
                </td>
                <td>
                  <code className={s.inlineCode}>--space-elements-l</code>（20px）
                </td>
              </tr>
              <tr>
                <td>
                  <code className={s.inlineCode}>medium</code>（默认）
                </td>
                <td>600px</td>
                <td>
                  <code className={s.inlineCode}>cnHeadlineSStrong</code>
                </td>
                <td>32px</td>
              </tr>
              <tr>
                <td>
                  <code className={s.inlineCode}>large</code>
                </td>
                <td>800px</td>
                <td>
                  <code className={s.inlineCode}>cnHeadlineSStrong</code>
                </td>
                <td>32px</td>
              </tr>
            </tbody>
          </table>
          <div className={s.demoRow}>
            <Button onClick={() => setSizeOpen('small')}>Small 400</Button>
            <Button onClick={() => setSizeOpen('medium')}>Medium 600</Button>
            <Button onClick={() => setSizeOpen('large')}>Large 800</Button>
            <Button onClick={() => setTwoColumnOpen(true)}>Large 800 双列布局</Button>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>静态方法</h3>
        <p className={`cnBodyM ${s.description}`}>
          支持 <code className={s.inlineCode}>confirm</code>、<code className={s.inlineCode}>info</code>、
          <code className={s.inlineCode}>success</code>、<code className={s.inlineCode}>error</code>、
          <code className={s.inlineCode}>warning</code> 等，用法与 antd Modal 一致，样式自动适配。静态弹窗标题使用{' '}
          <code className={s.inlineCode}>cnHeadlineMsStrong</code>，内边距{' '}
          <code className={s.inlineCode}>--space-elements-l</code>（20px）；静态方法弹窗 body 上间距{' '}
          <code className={s.inlineCode}>--space-elements-xxs</code>（4px）。
        </p>
        <CodeBlock>{`HojoModal.confirm({
  title: '确认删除',
  content: '删除后无法恢复，是否继续？',
  okText: '删除',
  cancelText: '取消',
  onOk: () => { /* ... */ },
});

HojoModal.info({
  title: '提示',
  content: '操作已完成',
  okText: '知道了',
});`}</CodeBlock>
        <div className={s.docCard}>
          <div className={s.demoRow}>
            <Button onClick={showConfirm}>HojoModal.confirm</Button>
            <Button onClick={showInfo}>HojoModal.info</Button>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>底部栏</h3>
        <ul className={`cnBodyM ${s.docList}`}>
          <li>
            传入 <code className={s.inlineCode}>onOk</code> / <code className={s.inlineCode}>onCancel</code>{' '}
            时，自动渲染默认底栏（HojoButton，120×44，间距{' '}
            <code className={s.inlineCode}>--space-elements-s</code>）
          </li>
          <li>
            自定义底栏：传入 <code className={s.inlineCode}>footer</code>，推荐使用{' '}
            <code className={s.inlineCode}>HojoModal.Footer</code>
          </li>
          <li>
            隐藏底栏：传入 <code className={s.inlineCode}>footer={'{null}'}</code>
          </li>
        </ul>
        <CodeBlock>{`<HojoModal.Footer
  cancelText="取消"
  okText="保存"
  onCancel={() => setOpen(false)}
  onOk={() => setOpen(false)}
/>`}</CodeBlock>
        <div className={s.docCard}>
          <div className={s.demoRow}>
            <span className={`cnBodyS ${s.demoLabel}`}>自定义底栏</span>
            <Button onClick={() => setCustomFooterOpen(true)}>HojoModal.Footer</Button>
          </div>
          <div className={s.demoRow}>
            <span className={`cnBodyS ${s.demoLabel}`}>无底部</span>
            <Button onClick={() => setNoFooterOpen(true)}>footer=null</Button>
          </div>
        </div>
      </div>

      <div className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>高度与内容滚动</h3>
        <ul className={`cnBodyM ${s.docList}`}>
          <li>
            弹窗整体最大高度：<code className={s.inlineCode}>min(600px, calc(100vh - 80px))</code>
          </li>
          <li>
            内容超出时，仅内容区纵向滚动；标题、关闭按钮、底栏在弹窗框架内保持固定
          </li>
          <li>
            内容区上间距：普通弹窗 <code className={s.inlineCode}>--space-elements-l</code>（20px）；静态方法弹窗 body{' '}
            <code className={s.inlineCode}>--space-elements-xxs</code>（4px）
          </li>
          <li>滚动条隐藏，保留滚轮 / 触控板滚动能力</li>
        </ul>
      </div>

      <div className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>其他能力</h3>
        <div className={s.docCard}>
          <table className={s.specTable}>
          <thead>
            <tr>
              <th>属性 / 能力</th>
              <th>说明</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code className={s.inlineCode}>fitContainer</code>
              </td>
              <td>
                挂载到局部容器时，遮罩与弹层限定在容器内（如图标库预览），默认{' '}
                <code className={s.inlineCode}>false</code>
              </td>
            </tr>
            <tr>
              <td>
                <code className={s.inlineCode}>centered</code>
              </td>
              <td>
                垂直居中，默认 <code className={s.inlineCode}>true</code>
              </td>
            </tr>
            <tr>
              <td>其余 antd ModalProps</td>
              <td>
                <code className={s.inlineCode}>open</code>、<code className={s.inlineCode}>title</code>、
                <code className={s.inlineCode}>confirmLoading</code>、<code className={s.inlineCode}>className</code>{' '}
                等均可透传
              </td>
            </tr>
            <tr>
              <td>静态工具</td>
              <td>
                <code className={s.inlineCode}>destroyAll</code>、<code className={s.inlineCode}>useModal</code>
              </td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>

      <div className={s.section}>
        <h3 className={sectionTitleClass(s.sectionTitle)}>视觉规范摘要</h3>
        <div className={s.docCard}>
          <table className={s.specTable}>
          <thead>
            <tr>
              <th>项目</th>
              <th>规范</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>圆角</td>
              <td>
                <code className={s.inlineCode}>--radius-card</code>（16px）
              </td>
            </tr>
            <tr>
              <td>遮罩</td>
              <td>
                <code className={s.inlineCode}>rgba(0, 0, 0, 0.3)</code>
              </td>
            </tr>
            <tr>
              <td>关闭按钮底托</td>
              <td>
                <code className={s.inlineCode}>--size-icon-xl</code>（36×36），背景{' '}
                <code className={s.inlineCode}>--container-secondary</code>
              </td>
            </tr>
            <tr>
              <td>关闭图标</td>
              <td>
                <code className={s.inlineCode}>system-close-outline</code>，尺寸{' '}
                <code className={s.inlineCode}>--size-icon-xs</code>（16×16）
              </td>
            </tr>
            <tr>
              <td>底栏按钮</td>
              <td>
                <code className={s.inlineCode}>HojoButton</code> size=&quot;large&quot;（44px 高 × 120px 宽）
              </td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>

      <HojoModal
        open={basicOpen}
        title="基础弹窗 · 内容滚动"
        onCancel={() => setBasicOpen(false)}
        onOk={() => setBasicOpen(false)}
        okText="确定"
        cancelText="取消"
      >
        <div className={s.modalBody}>
          <p className={`cnBodyS ${s.scrollNote}`}>
            向下滚动查看效果：内容区可滚动，滚动条隐藏；标题与底栏保持固定。
          </p>
          {Array.from({ length: BASIC_SCROLL_BLOCK_COUNT }, (_, i) => (
            <div key={i} className={`cnBodyS ${s.longContentBlock}`}>
              滚动内容区块 {i + 1} / {BASIC_SCROLL_BLOCK_COUNT}
            </div>
          ))}
          <p className={`cnBodyS ${s.scrollEdgeHint}`}>已滚动至内容底部</p>
        </div>
      </HojoModal>

      {sizeOpen ? (
        <HojoModal
          open
          size={sizeOpen}
          title={`${sizeOpen.toUpperCase()} 弹窗`}
          onCancel={() => setSizeOpen(null)}
          onOk={() => setSizeOpen(null)}
          okText="确定"
          cancelText="取消"
        >
          <p className="cnBodyM">
            当前宽度：
            {sizeOpen === 'small' ? '400px' : sizeOpen === 'medium' ? '600px' : '800px'}
          </p>
        </HojoModal>
      ) : null}

      <HojoModal
        open={customFooterOpen}
        title="自定义底部按钮"
        footer={
          <HojoModal.Footer
            cancelText="取消"
            okText="保存"
            onCancel={() => setCustomFooterOpen(false)}
            onOk={() => setCustomFooterOpen(false)}
          />
        }
        onCancel={() => setCustomFooterOpen(false)}
      >
        <p className="cnBodyM">底部使用 HojoModal.Footer，按钮尺寸与默认底栏一致（120×44）。</p>
      </HojoModal>

      <HojoModal
        open={noFooterOpen}
        title="无底部操作栏"
        footer={null}
        onCancel={() => setNoFooterOpen(false)}
      >
        <p className="cnBodyM">仅展示内容与关闭按钮，无默认确定/取消。</p>
      </HojoModal>

      <HojoModal
        open={twoColumnOpen}
        size="large"
        title="Large 800 双列内容"
        onCancel={() => setTwoColumnOpen(false)}
        onOk={() => setTwoColumnOpen(false)}
        okText="确定"
        cancelText="取消"
      >
        <div className={s.twoColumnBody}>
          <div className={s.twoColumnPanel}>
            <h3 className={`cnHeadlineSStrong ${s.twoColumnPanelTitle}`}>可选项目</h3>
            <p className="cnBodyS">800px 宽度适合左右分栏展示列表与详情。</p>
            <ul className={s.twoColumnList}>
              {['会议纪要模板', '产品需求文档', '周报汇总'].map((item) => (
                <li key={item} className={`cnBodyS ${s.twoColumnListItem}`}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className={s.twoColumnPanel}>
            <h3 className={`cnHeadlineSStrong ${s.twoColumnPanelTitle}`}>预览详情</h3>
            <p className="cnBodyM">右侧区域用于展示选中项的摘要、属性或表单字段。</p>
            <p className="cnBodyS">
              双列间距 <code className={s.inlineCode}>--space-elements-l</code>（20px）。
            </p>
          </div>
        </div>
      </HojoModal>
    </UiComponentDocPage>
  );
}

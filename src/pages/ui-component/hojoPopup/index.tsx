import { useState } from 'react';
import s from './index.module.less';
import HojoPopup from '@/components/ui/HojoPopup';
import { Button } from 'antd-mobile';
import { UiComponentDocPage } from '../_shared';

export function pageConfig() {
  return {
    title: 'HojoPopup Demo',
  };
}

export default function CustomPopupDemo() {
  const [shortContentVisible, setShortContentVisible] = useState(false);
  const [longContentVisible, setLongContentVisible] = useState(false);
  const [veryLongContentVisible, setVeryLongContentVisible] = useState(false);
  const [noTitleVisible, setNoTitleVisible] = useState(false);
  const [popupContainer, setPopupContainer] = useState<HTMLDivElement | null>(null);
  const [internalPopupVisible, setInternalPopupVisible] = useState(false);
  return (
    <UiComponentDocPage
      title="HojoPopup 最大高度示例"
      description="底部弹层：短内容、长内容滚动、无标题栏与自定义挂载容器等场景演示。"
    >
      <div className={s.demoContainer} ref={setPopupContainer}>
      <div className={s.buttonGroup}>
        <Button color="primary" block onClick={() => setShortContentVisible(true)} className={s.button}>
          打开短内容弹窗（不触发最大高度）
        </Button>

        <Button color="primary" block onClick={() => setLongContentVisible(true)} className={s.button}>
          打开长内容弹窗（触发滚动）
        </Button>

        <Button color="primary" block onClick={() => setVeryLongContentVisible(true)} className={s.button}>
          无标题栏 + 自定义内容弹窗
        </Button>

        <Button color="success" block onClick={() => setNoTitleVisible(true)} className={s.button}>
          无标题 + 底部按钮弹窗
        </Button>

        <Button color="warning" block onClick={() => setInternalPopupVisible(true)} className={s.button}>
          内部弹窗示例
        </Button>
      </div>

      {/* 短内容弹窗 */}
      <HojoPopup
        visible={shortContentVisible}
        onClose={() => setShortContentVisible(false)}
        showHeader={false}
        showButton
        type="close"
      >
        <div className={s.content}>
          <div className={s.section}>
            <h3>这是一个短内容示例</h3>
            <p>当内容高度小于最大高度限制时，弹窗会自动适应内容高度。</p>
            <p>max-height: calc(80vh - safe-area-inset)</p>
            <p>实际高度由内容决定。</p>
          </div>
        </div>
      </HojoPopup>

      {/* 长内容弹窗 */}
      <HojoPopup
        visible={longContentVisible}
        onClose={() => setLongContentVisible(false)}
        title="长内容示例"
        subtitle="内容超出，触发滚动"
        type="close"
      >
        <div className={s.content}>
          {Array.from({ length: 15 }, (_, i) => (
            <div key={i} className={s.section}>
              <h3>第 {i + 1} 个区块</h3>
              <p>这是一段示例文本，用于演示当内容超出最大高度限制时的滚动效果。</p>
              <p>HojoPopup 的 contentWrapper 设置了 max-height 和 overflow-y: auto。</p>
              <p>当内容高度超过限制时，会自动出现滚动条。</p>
            </div>
          ))}
        </div>
      </HojoPopup>

      {/* 无标题栏 + 自定义内容弹窗 */}
      <HojoPopup
        visible={veryLongContentVisible}
        onClose={() => setVeryLongContentVisible(false)}
        type="close"
        showHeader={false}
        showButton
      >
        <div className={s.content}>
          <div className={s.infoBox}>
            <strong>🎨 配置说明：</strong>
            <ul style={{ marginTop: 8, paddingLeft: 20 }}>
              <li>
                <code>showHeader={'{false}'}</code> - 隐藏默认标题栏
              </li>
              <li>
                <code>showButton={'{true}'}</code> - 显示右上角关闭按钮（绝对定位）
              </li>
              <li>
                <code>type="close"</code> - 使用 X 关闭图标
              </li>
            </ul>
          </div>

          {/* 示例内容列表 */}
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className={s.card}>
              <div className={s.cardHeader}>
                <span className={s.cardTitle}>项目 #{i + 1}</span>
                <span className={s.cardBadge}>NEW</span>
              </div>
              <div className={s.cardBody}>
                <p>📌 这是第 {i + 1} 个选项的描述内容</p>
                <p style={{ fontSize: 12, color: '#999' }}>可以自由滚动查看所有内容，不会影响外部页面</p>
              </div>
              <div className={s.cardFooter}>
                <Button
                  size="small"
                  color="primary"
                  fill="outline"
                  onClick={() => {
                    console.log(`选中项目 ${i + 1}`);
                    setVeryLongContentVisible(false);
                  }}
                >
                  选择
                </Button>
              </div>
            </div>
          ))}

          <div className={s.bottomTip}>
            <p>✨ 适用场景：</p>
            <ul style={{ textAlign: 'left', paddingLeft: 20 }}>
              <li>需要自定义标题样式和排版</li>
              <li>内容较多，需要滚动查看</li>
              <li>希望有右上角关闭按钮但不需要固定标题栏</li>
            </ul>
          </div>
        </div>
      </HojoPopup>

      {/* 无标题 + 右上角关闭按钮弹窗 */}
      <HojoPopup
        visible={noTitleVisible}
        onClose={() => setNoTitleVisible(false)}
        showHeader={false}
        showButton
        type="close"
      >
        <div className={s.content}>
          <div className={s.section}>
            <h2 style={{ textAlign: 'center', marginBottom: 16 }}>无标题弹窗示例</h2>
            <p>这个弹窗配置了：</p>
            <ul>
              <li>
                <code>showHeader={'{false}'}</code> - 不显示顶部标题栏
              </li>
              <li>
                <code>showButton={'{true}'}</code> - 显示右上角关闭按钮
              </li>
              <li>
                <code>type="close"</code> - 使用关闭图标样式
              </li>
            </ul>
            <p style={{ marginTop: 16 }}>适用场景：</p>
            <ul>
              <li>需要在内容区域自定义标题样式</li>
              <li>不需要固定的顶部标题栏</li>
              <li>保留右上角关闭功能</li>
            </ul>
            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <Button
                color="primary"
                block
                onClick={() => {
                  console.log('确认操作');
                  setNoTitleVisible(false);
                }}
              >
                确认
              </Button>
            </div>
          </div>
        </div>
      </HojoPopup>

      {popupContainer ? (
        <HojoPopup
          visible={internalPopupVisible}
          onClose={() => {
            setInternalPopupVisible(false);
          }}
          title="挂载到 demoContainer（80% 高度）"
          subtitle="当前弹窗通过 getContainer 挂在 demoContainer，且高度限制为父容器的 80%"
          type="close"
          fullWidth
          getContainer={() => popupContainer}
          className={s.internalPopupBody}
          bodyStyle={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}
          containerStyle={{ height: '80%', maxHeight: '80%' }}
        >
          <div className={s.content}>
            <div className={s.section}>
              <h3>示例内容</h3>
              <p>这个弹窗没有挂到默认的 body，而是挂到了当前页面最外层的 demoContainer。</p>
              <p>同时它的最大展示高度被约束为父容器的 80%，不会再无限向外撑开。</p>
            </div>

            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className={s.section}>
                <h3>内容区块 #{i + 1}</h3>
                <p>这是用于演示的填充内容，方便观察内容较多时在 80% 高度限制下的滚动行为。</p>
              </div>
            ))}
          </div>
        </HojoPopup>
      ) : null}
      </div>
    </UiComponentDocPage>
  );
}

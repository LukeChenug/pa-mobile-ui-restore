import React, { useRef } from 'react';
import { Button } from 'antd';
import HojoToast from '@/components/ui/HojoToast';
import HojoRemoteSvgIcon from '@/components/ui/HojoRemoteSvgIcon';
import { getOssUriPrefix } from '@/config';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'HojoToast 示例',
  };
}

const CustomToastDemo: React.FC = () => {
  const container1Ref = useRef<HTMLDivElement>(null);
  const container2Ref = useRef<HTMLDivElement>(null);
  const container3Ref = useRef<HTMLDivElement>(null);
  const container4Ref = useRef<HTMLDivElement>(null);
  const container5Ref = useRef<HTMLDivElement>(null);
  const container6Ref = useRef<HTMLDivElement>(null);
  const toast4Ref = useRef<{ close: () => void } | null>(null);

  return (
    <UiComponentDocPage
      title="HojoToast"
      description={
        <>
          相对于父容器定位的 Toast，可自定义距底距离。使用 <code>HojoToast.show()</code> 调用，用法类似{' '}
          <code>Toast.show()</code>。
        </>
      }
    >
      {/* 示例 1: 默认距离底部 20px */}
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>示例 1: 距离底部 20px（默认）</div>
        <div className={s.exampleContainer} ref={container1Ref}>
          <Button
            type="primary"
            onClick={() => {
              HojoToast.show({
                content: <span className="cnBodyS">已开启译文播报</span>,
                bottom: 20,
                duration: 2000,
                container: container1Ref.current!,
              });
            }}
          >
            显示 Toast（底部 20px）
          </Button>
        </div>
      </div>

      {/* 示例 2: 距离底部 10px */}
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>示例 2: 距离底部 10px</div>
        <div className={s.exampleContainer} ref={container2Ref}>
          <Button
            type="primary"
            onClick={() => {
              HojoToast.show({
                content: <span className="cnBodyS">已关闭译文播报</span>,
                bottom: 10,
                duration: 2000,
                container: container2Ref.current!,
              });
            }}
          >
            显示 Toast（底部 10px）
          </Button>
        </div>
      </div>

      {/* 示例 3: 距离底部 50px */}
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>示例 3: 距离底部 50px</div>
        <div className={s.exampleContainer} ref={container3Ref}>
          <Button
            type="primary"
            onClick={() => {
              HojoToast.show({
                content: <span className="cnBodyS">自定义距离的 Toast</span>,
                bottom: 50,
                duration: 2000,
                container: container3Ref.current!,
              });
            }}
          >
            显示 Toast（底部 50px）
          </Button>
        </div>
      </div>

      {/* 示例 4: 不自动关闭 */}
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>示例 4: 不自动关闭（duration: 0）</div>
        <div className={s.exampleContainer} ref={container4Ref}>
          <Button
            type="primary"
            onClick={() => {
              const result = HojoToast.show({
                content: <span className="cnBodyS">点击按钮手动关闭</span>,
                bottom: 30,
                duration: 0, // 不自动关闭
                container: container4Ref.current!,
              });
              toast4Ref.current = result || null;
            }}
          >
            显示 Toast（不自动关闭）
          </Button>
          <Button
            style={{ marginLeft: 10 }}
            onClick={() => {
              if (toast4Ref.current) {
                toast4Ref.current.close();
                toast4Ref.current = null;
              }
            }}
          >
            手动关闭
          </Button>
        </div>
      </div>

      {/* 示例 5: 使用选择器字符串 */}
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>示例 5: 使用选择器字符串指定容器</div>
        <div className={s.exampleContainer} id="example-container-5">
          <Button
            type="primary"
            onClick={() => {
              HojoToast.show({
                content: <span className="cnBodyS">使用选择器指定容器</span>,
                bottom: 40,
                duration: 2000,
                container: '#example-container-5',
              });
            }}
          >
            显示 Toast（使用选择器）
          </Button>
        </div>
      </div>

      {/* 示例 6: 使用 body 作为容器（默认） */}
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>示例 6: 使用 body 作为容器（默认）</div>
        <div className={s.exampleContainer} ref={container5Ref}>
          <Button
            type="primary"
            onClick={() => {
              HojoToast.show({
                content: <span className="cnBodyS">相对于 body 定位的 Toast</span>,
                bottom: 100,
                duration: 2000,
                // 不传 container，默认使用 document.body
              });
            }}
          >
            显示 Toast（body 容器）
          </Button>
        </div>
      </div>

      {/* 示例 7: 带图标的内容 */}
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>示例 7: 带图标的内容</div>
        <div className={s.exampleContainer} ref={container6Ref}>
          <Button
            type="primary"
            onClick={() => {
              HojoToast.show({
                content: (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <HojoRemoteSvgIcon
                      url={`${getOssUriPrefix()}/assets/global-img/pa/translate/voiceOn.svg`}
                      style={{ fontSize: 16 }}
                    />
                    <span className="cnBodyS">已启用我的音色播报</span>
                  </div>
                ),
                bottom: 30,
                duration: 2000,
                container: container6Ref.current!,
              });
            }}
          >
            显示 Toast（带图标）
          </Button>
        </div>
      </div>

      {/* 示例 8: 使用 clear() 方法 */}
      <div className={s.exampleBox}>
        <div className={s.exampleTitle}>示例 8: 使用 clear() 方法关闭 Toast</div>
        <div className={s.exampleContainer}>
          <Button
            type="primary"
            onClick={() => {
              HojoToast.show({
                content: <span className="cnBodyS">点击下方按钮关闭我</span>,
                bottom: 30,
                duration: 0, // 不自动关闭
              });
            }}
          >
            显示 Toast
          </Button>
          <Button
            style={{ marginLeft: 10 }}
            onClick={() => {
              HojoToast.clear();
            }}
          >
            使用 clear() 关闭
          </Button>
        </div>
      </div>

      {/* 说明 */}
      <div className={s.docPanel}>
        <h3 className={sectionTitleClass(s.subtitle)}>使用说明</h3>
        <div className={s.codeBlock}>
          <pre>
            {`HojoToast.show({
  content: <span className="cnBodyS">已开启译文播报</span>,
  bottom: 20,        // 距离父容器底部的距离（px），默认 20
  duration: 2000,   // 显示时长（ms），0 表示不自动关闭，默认 2000
  container: element // 父容器元素或选择器字符串，默认 document.body
});`}
          </pre>
        </div>
        <ul className={s.usageList}>
          <li>
            <strong>content</strong>: Toast 显示的内容，可以是 ReactNode
          </li>
          <li>
            <strong>bottom</strong>: 距离父容器底部的距离（px），默认为 20px
          </li>
          <li>
            <strong>duration</strong>: 显示时长（ms），0 表示不自动关闭，默认为 2000ms
          </li>
          <li>
            <strong>container</strong>: 父容器元素（HTMLElement）或选择器字符串，默认为 document.body。如果容器是 static
            定位，会自动设置为 relative
          </li>
        </ul>
        <div className={s.note}>
          <strong>返回值：</strong>
          <code>HojoToast.show()</code> 返回一个对象，包含 <code>close()</code>
          方法，可以手动关闭 Toast。
          <pre style={{ marginTop: 10, background: '#fff', padding: '10px', borderRadius: '4px' }}>
            {`const toast = HojoToast.show({ ... });
toast.close(); // 手动关闭`}
          </pre>
        </div>
        <div className={s.note}>
          <strong>静态方法：</strong>
          <ul>
            <li>
              <code>HojoToast.show(options)</code>: 显示 Toast，返回包含 close() 方法的对象
            </li>
            <li>
              <code>HojoToast.clear(immediate?)</code>: 关闭当前 Toast，immediate 为 true 时立即关闭（不等待动画）
            </li>
          </ul>
        </div>
        <div className={s.note}>
          <strong>注意事项：</strong>
          <ul>
            <li>如果容器是 static 定位，会自动设置为 relative</li>
            <li>每次调用 show() 会自动关闭之前的 Toast</li>
            <li>content 可以是任意 ReactNode，支持复杂内容（图标、多行文本等）</li>
            <li>duration 为 0 时，Toast 不会自动关闭，需要手动调用 close() 或 clear()</li>
            <li>container 可以是 HTMLElement 或 CSS 选择器字符串（如 '#container'）</li>
            <li>不传 container 时，默认使用 document.body</li>
          </ul>
        </div>
      </div>
    </UiComponentDocPage>
  );
};

export default CustomToastDemo;

import React, { useState } from 'react';
import HojoButton from '@/components/ui/HojoButton';
import { UiComponentDocPage, sectionTitleClass } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'Button',
  };
}

const CustomButtonDemo: React.FC = () => {
  const [clickCount, setClickCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setClickCount((prev) => prev + 1);
  };

  const handleAsyncClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      console.log('异步操作完成');
    }, 2000);
  };

  return (
    <UiComponentDocPage
      title="Button"
      description="HojoButton 按钮变体、尺寸与常见场景演示。"
    >
      {/* 基础用法 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>基础用法</h2>
        <p className={`cnBodyM ${s.description}`}>两种按钮变体：default（黑色）和 white（白色描边）</p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">default 变体（黑色按钮）</span>
            <div style={{ width: '160px', height: '40px' }}>
              <HojoButton variant="default" onClick={handleClick}>
                Default Button
              </HojoButton>
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">white 变体（白色描边按钮）</span>
            <div style={{ width: '160px', height: '40px' }}>
              <HojoButton variant="white" onClick={handleClick}>
                White Button
              </HojoButton>
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">点击次数：{clickCount}</span>
          </div>
        </div>
      </div>

      {/* 不同尺寸 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>尺寸选项</h2>
        <p className={`cnBodyM ${s.description}`}>通过 size 属性快速设置按钮高度，或使用 style 自定义</p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">小按钮 (size="small", 28px)</span>
            <HojoButton size="small">小按钮</HojoButton>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">默认按钮（自适应内容）</span>
            <HojoButton>默认按钮</HojoButton>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">大按钮 (size="large", 44px)</span>
            <HojoButton size="large">大按钮</HojoButton>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">自定义高度 (36px)</span>
            <HojoButton style={{ height: '36px' }}>自定义高度</HojoButton>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">全宽大按钮</span>
            <div className={s.fullWidthWrapper}>
              <HojoButton size="large" style={{ width: '100%' }}>
                全宽大按钮
              </HojoButton>
            </div>
          </div>
        </div>
      </div>

      {/* Flex 布局 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>Flex 布局</h2>
        <p className={`cnBodyM ${s.description}`}>按钮与 Flex 布局完美配合，支持响应式设计</p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">等宽双按钮（默认尺寸）</span>
            <div className={s.buttonGroup}>
              <HojoButton variant="white" style={{ flex: 1 }}>
                取消
              </HojoButton>
              <HojoButton variant="default" style={{ flex: 1 }}>
                确认
              </HojoButton>
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">小按钮 + 大按钮（强调主操作）</span>
            <div className={s.buttonGroup}>
              <HojoButton size="small" variant="white" style={{ flex: 1 }}>
                取消
              </HojoButton>
              <HojoButton size="large" variant="default" style={{ flex: 1 }}>
                确认删除
              </HojoButton>
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">三按钮布局（小尺寸）</span>
            <div className={s.buttonGroup}>
              <HojoButton size="small" variant="white" style={{ flex: 1 }}>
                取消
              </HojoButton>
              <HojoButton size="small" variant="white" style={{ flex: 1 }}>
                保存草稿
              </HojoButton>
              <HojoButton size="small" variant="default" style={{ flex: 1 }}>
                提交
              </HojoButton>
            </div>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">工具栏按钮组（小尺寸）</span>
            <div className={s.buttonGroup}>
              <HojoButton size="small">编辑</HojoButton>
              <HojoButton size="small">删除</HojoButton>
              <HojoButton size="small">分享</HojoButton>
            </div>
          </div>
        </div>
      </div>

      {/* 禁用状态 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>禁用状态</h2>
        <p className={`cnBodyM ${s.description}`}>按钮支持禁用状态</p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">禁用的 default 按钮</span>
            <HojoButton disabled variant="default" style={{ width: '160px', height: '40px' }}>
              禁用按钮
            </HojoButton>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">禁用的 white 按钮</span>
            <HojoButton disabled variant="white" style={{ width: '160px', height: '40px' }}>
              禁用按钮
            </HojoButton>
          </div>
        </div>
      </div>

      {/* 自定义样式 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>自定义样式</h2>
        <p className={`cnBodyM ${s.description}`}>可以通过 style 属性覆盖默认样式</p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">自定义圆角</span>
            <HojoButton style={{ width: '160px', height: '40px', borderRadius: '8px' }}>圆角 8px</HojoButton>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">自定义边框颜色</span>
            <HojoButton
              variant="white"
              style={{ width: '160px', height: '40px', borderColor: '#FF6B6B', color: '#FF6B6B' }}
            >
              红色边框
            </HojoButton>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">自定义背景色</span>
            <HojoButton
              style={{ width: '160px', height: '40px', backgroundColor: '#4ECDC4', borderColor: '#4ECDC4' }}
            >
              青色按钮
            </HojoButton>
          </div>
        </div>
      </div>

      {/* 实际应用场景 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>实际应用场景</h2>
        <p className={`cnBodyM ${s.description}`}>按钮在实际场景中的应用示例</p>

        <div className={s.demoCard}>
          {/* 对话框场景 */}
          <div className={s.demoItem}>
            <span className="cnBodyS">对话框操作</span>
            <div className={s.dialogDemo}>
              <div className={s.dialogContent}>
                <h3 className="cnHeadlineXsStrong">确认删除</h3>
                <p className="cnBodyM">删除后将无法恢复，确定要删除吗？</p>
              </div>
              <div className={s.buttonGroup}>
                <HojoButton variant="white" style={{ flex: 1, height: '40px' }}>
                  取消
                </HojoButton>
                <HojoButton variant="default" style={{ flex: 1, height: '40px' }}>
                  确认删除
                </HojoButton>
              </div>
            </div>
          </div>

          {/* 表单场景 */}
          <div className={s.demoItem}>
            <span className="cnBodyS">表单提交</span>
            <div className={s.formDemo}>
              <input className={s.input} placeholder="请输入用户名" />
              <input className={s.input} type="password" placeholder="请输入密码" />
              <HojoButton
                variant="default"
                style={{ width: '100%', height: '44px' }}
                disabled={isLoading}
                onClick={handleAsyncClick}
              >
                {isLoading ? '登录中...' : '登录'}
              </HojoButton>
            </div>
          </div>

          {/* 卡片操作场景 */}
          <div className={s.demoItem}>
            <span className="cnBodyS">卡片操作</span>
            <div className={s.cardDemo}>
              <div className={s.cardHeader}>
                <h3 className="cnHeadlineXsStrong">知识库归档提醒</h3>
                <p className="cnBodyS">咖啡研习百科.pdf 已完成归档</p>
              </div>
              <div className={s.buttonGroup}>
                <HojoButton
                  variant="white"
                  style={{ flex: 1, height: '40px', border: '1px solid var(--divider-list)' }}
                >
                  本次不归档
                </HojoButton>
                <HojoButton variant="default" style={{ flex: 1, height: '40px' }}>
                  查看详情
                </HojoButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 交互说明 */}
      <div className={s.section}>
        <h2 className={sectionTitleClass()}>交互特性</h2>
        <p className={`cnBodyM ${s.description}`}>按钮的 hover/active/focus 状态不改变样式，保持视觉稳定</p>

        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">尝试点击、悬停、聚焦下面的按钮</span>
            <HojoButton style={{ width: '200px', height: '44px' }}>交互测试按钮</HojoButton>
            <p className="cnBodyS" style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>
              注意：按钮在不同状态下样式保持一致
            </p>
          </div>
        </div>
      </div>
    </UiComponentDocPage>
  );
};

export default CustomButtonDemo;

import React from 'react';
import { Dialog as MobileDialog } from 'antd-mobile';
import { Button } from 'antd-mobile';
import HojoButton from '@/components/ui/HojoButton';
import { UiComponentDocPage } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'MobileDialog (antd-mobile Dialog) 示例',
  };
}

export default function MobileDialogDemo() {
  const showConfirmDialog = () => {
    const handler = MobileDialog.show({
      title: '结束并退出面对面互译',
      content: (
        <div className={s.dialogCustomBody}>
          <p className={`cnBodyM ${s.dialogCustomDesc}`}>点击后将退出面对面互译并保存</p>
          <div className={s.dialogCustomActions}>
            <HojoButton variant="white" size="large" className={s.dialogActionBtn} onClick={() => handler.close()}>
              取消
            </HojoButton>
            <HojoButton
              variant="default"
              size="large"
              className={s.dialogActionBtn}
              onClick={() => {
                handler.close();
                console.log('已确认退出');
              }}
            >
              退出
            </HojoButton>
          </div>
        </div>
      ),
      actions: [],
      className: 'dialog',
    });
  };

  const showSimpleDialog = () => {
    const handler = MobileDialog.show({
      title: '提示',
      content: (
        <div className={s.dialogCustomBody}>
          <p className={`cnBodyM ${s.dialogCustomDesc}`}>这是一条简单提示，点击按钮关闭</p>
          <div className={`${s.dialogCustomActions} ${s.dialogCustomActionsSingle}`}>
            <HojoButton variant="default" size="large" className={s.dialogActionBtnFull} onClick={() => handler.close()}>
              知道了
            </HojoButton>
          </div>
        </div>
      ),
      actions: [],
      className: 'dialog',
    });
  };

  return (
    <UiComponentDocPage
      title="MobileDialog"
      description={
        <>
          使用 antd-mobile 的 Dialog.show()，标题走 <code className={s.inlineCode}>title</code>，说明与底部操作区放在{' '}
          <code className={s.inlineCode}>content</code>，底部按钮使用项目{' '}
          <code className={s.inlineCode}>HojoButton</code>，<code className={s.inlineCode}>actions</code>{' '}
          传空数组以隐藏默认 antd-mobile 按钮。
        </>
      }
    >
      <div className={s.section}>
        <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">双按钮确认弹窗（取消 + 退出）</span>
            <Button color="primary" onClick={showConfirmDialog}>
              打开确认弹窗
            </Button>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">单按钮提示弹窗</span>
            <Button color="primary" fill="outline" onClick={showSimpleDialog}>
              打开提示弹窗
            </Button>
          </div>
        </div>

        <div className={s.codeBlock}>
          <pre className="cnBodyS">
            {`const handler = MobileDialog.show({
  title: '结束并退出面对面互译',
  content: (
    <div>
      <p className="cnBodyM">说明文案</p>
      <div className={s.dialogCustomActions}>
        <HojoButton variant="white" size="large" onClick={() => handler.close()}>取消</HojoButton>
        <HojoButton variant="default" size="large" onClick={() => { handler.close(); handleQuit(); }}>退出</HojoButton>
      </div>
    </div>
  ),
  actions: [],
  className: 'dialog',
});`}
          </pre>
        </div>
      </div>
    </UiComponentDocPage>
  );
}

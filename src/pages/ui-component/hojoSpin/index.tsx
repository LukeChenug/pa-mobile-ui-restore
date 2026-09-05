import React, { useState } from 'react';
import HojoSpin from '@/components/ui/HojoSpin';
import { UiComponentDocPage } from '../_shared';
import s from './index.module.less';

export function pageConfig() {
  return {
    title: 'HojoSpin 示例',
  };
}

const CommonSpinDemo: React.FC = () => {
  const [showSpin, setShowSpin] = useState(false);

  return (
    <UiComponentDocPage title="HojoSpin" description="全屏居中加载态，适用于页面或区域加载中展示。">
      <div className={s.demoCard}>
          <div className={s.demoItem}>
            <span className="cnBodyS">点击下方按钮切换加载态</span>
            <button
              type="button"
              className={s.toggleBtn}
              onClick={() => setShowSpin((v) => !v)}
            >
              {showSpin ? '隐藏' : '显示'} HojoSpin
            </button>
          </div>

          <div className={s.demoItem}>
            <span className="cnBodyS">预览区域（相对定位容器内居中）</span>
            <div className={s.spinPreview}>
              {showSpin && <HojoSpin />}
              {!showSpin && (
                <span className={`cnBodyS ${s.placeholder}`}>内容区域</span>
              )}
            </div>
          </div>
        </div>
    </UiComponentDocPage>
  );
};

export default CommonSpinDemo;

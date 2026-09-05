import { useEffect, useState } from 'react';

/** 含大屏手机横屏宽度，避免横屏退回「侧栏 + 小框」 */
const MOBILE_WORKBENCH_MQ = '(max-width: 896px)';

/**
 * 手机浏览器打开工作台 URL 时为 true，用于全屏预览、安全区与真机观感。
 */
export function useWorkbenchMobileViewport(): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_WORKBENCH_MQ);
    const apply = () => setMatches(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  return matches;
}

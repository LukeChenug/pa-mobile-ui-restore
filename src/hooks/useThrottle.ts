import { useCallback, useRef, useEffect } from 'react';

interface ThrottleOptions {
  leading?: boolean;
  trailing?: boolean;
}

/**
 * 自定义节流 Hook（不依赖 lodash）
 * @param callback 要节流的回调函数
 * @param delay 延迟时间（毫秒）
 * @param options 节流选项
 * @returns 节流后的函数
 */
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number,
  options: ThrottleOptions = { leading: true, trailing: true },
): T {
  const lastCallTimeRef = useRef<number>(0);
  const lastArgsRef = useRef<Parameters<T>>();
  const timerRef = useRef<NodeJS.Timeout>();
  const isThrottledRef = useRef<boolean>(false);

  const { leading = true, trailing = true } = options;

  const throttledFn = useCallback(
    (...args: Parameters<T>) => {
      const now = Date.now();
      const timeSinceLastCall = now - lastCallTimeRef.current;

      lastArgsRef.current = args;

      const shouldCallLeading = leading && timeSinceLastCall >= delay;
      const isFirstCall = lastCallTimeRef.current === 0;

      // 清除之前的定时器
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = undefined;
      }

      if ((shouldCallLeading || isFirstCall) && !isThrottledRef.current) {
        // 立即执行（leading）
        lastCallTimeRef.current = now;
        isThrottledRef.current = true;
        callback(...args);

        // 设置节流期结束的定时器
        timerRef.current = setTimeout(() => {
          isThrottledRef.current = false;
        }, delay);
      } else if (trailing) {
        // 设置 trailing 调用
        const remainingTime = delay - timeSinceLastCall;
        timerRef.current = setTimeout(
          () => {
            if (lastArgsRef.current) {
              lastCallTimeRef.current = Date.now();
              callback(...lastArgsRef.current);
            }
            isThrottledRef.current = false;
          },
          remainingTime > 0 ? remainingTime : delay,
        );
      }
    },
    [callback, delay, leading, trailing],
  ) as T;

  // 取消函数
  const cancel = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = undefined;
    }
    isThrottledRef.current = false;
    lastCallTimeRef.current = 0;
    lastArgsRef.current = undefined;
  }, []);

  // 添加 cancel 方法到节流函数
  (throttledFn as any).cancel = cancel;

  // 清理函数
  useEffect(() => {
    return () => {
      cancel();
    };
  }, [cancel]);

  return throttledFn;
}

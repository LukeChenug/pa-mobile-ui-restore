import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface INativeMessage {
  action: string;
  params: any;
  timestamp?: number;
}

export interface INativeMessageState {
  lastNativeMessage: INativeMessage | null;
  setLastNativeMessage: (message: INativeMessage) => void;
  clearLastNativeMessage: () => void;
}

/**
 * 原生消息的全局状态
 * - 由 `webSystemPush` 中的 `handleNativeMessage` 更新
 * - 用于处理所有未在 switch 中定义的 action 类型
 * - 组件通过该 store 监听原生消息
 */
const useNativeMessageStore = create<INativeMessageState>()(
  devtools((set) => ({
    lastNativeMessage: null,

    setLastNativeMessage: (message) => set({ lastNativeMessage: message }),

    clearLastNativeMessage: () => set({ lastNativeMessage: null }),
  })),
);

export default useNativeMessageStore;

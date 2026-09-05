import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

export interface IPaMessage {
  conversationId: string;
  data: string;
}

export interface IPaMessageState {
  lastMessage: IPaMessage | null;
  setLastMessage: (message: IPaMessage) => void;
  clearLastMessage: () => void;
}

/**
 * PA消息的全局状态
 * - 由 `webSystemPush` 中的 `handlePaMessage` 更新
 * - InputArea 组件通过该 store 监听最新消息
 */
const usePaMessageStore = create<IPaMessageState>()(
  devtools((set) => ({
    lastMessage: null,

    setLastMessage: (message) => set({ lastMessage: message }),

    clearLastMessage: () => set({ lastMessage: null }),
  })),
);

export default usePaMessageStore;

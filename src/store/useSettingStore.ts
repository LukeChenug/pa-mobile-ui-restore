import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

interface ISettingState {
  headphonesEnabled: boolean; // 耳机是否连接
  soundEnabled: boolean; // 声音是否开启
  headphoneModalVisible: boolean; // 耳机弹窗是否可见
  setHeadphonesEnabled: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  setHeadphoneModalVisible: (visible: boolean) => void;
  toggleHeadphones: () => void;
  toggleSound: () => void;
}

const useSettingStore = create<ISettingState>()(
  devtools(
    persist(
      (set) => ({
        headphonesEnabled: false,
        soundEnabled: false,
        headphoneModalVisible: false,

        setHeadphonesEnabled: (enabled) => set({ headphonesEnabled: enabled }),
        setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
        setHeadphoneModalVisible: (visible) => set({ headphoneModalVisible: visible }),

        toggleHeadphones: () => set((state) => ({ headphonesEnabled: !state.headphonesEnabled })),
        toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      }),
      {
        name: 'omni-settings',
        // 排除 headphoneModalVisible，使其不被持久化
        // 这样刷新页面时会重置为 false，但页面跳转时会保持状态
        partialize: (state) => ({
          headphonesEnabled: state.headphonesEnabled,
          soundEnabled: state.soundEnabled,
          // headphoneModalVisible 不包含在持久化中
        }),
      },
    ),
  ),
);

export default useSettingStore;

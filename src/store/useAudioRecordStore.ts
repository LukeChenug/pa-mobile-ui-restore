import { message } from 'antd';
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

// 录音状态枚举
export enum EAudioRecordStatus {
  IDLE = 'idle', // 未开启
  RECORDING = 'recording', // 录音中
  PAUSED = 'paused', // 暂停
  SAVEING = 'saveing', // 保存中
  STOPPED = 'stopped', // 已关闭
  ERROR = 'error', // 出错
}

export interface IAudioRecordState {
  // 端侧录音返回的数据（结构由客户端决定，这里保持 any）
  audioRecordData: any | null;
  setAudioRecordData: (data: any) => void;
  clearAudioRecordData: () => void;
  // 录音状态
  recordStatusStore: {
    status: EAudioRecordStatus;
    isLoading: boolean;
    preStatus: EAudioRecordStatus;
    message?: string;
  };
  setRecordStatus: (statusData: { message?: string; status: EAudioRecordStatus; isLoading: boolean }) => void;
  reSetRecordStatus: () => void;
}

/**
 * 端侧录音数据的全局状态
 * - 由 `webSystemPush` 中的 `handleAudioRecord` 更新
 * - 页面（如 recording）通过该 store 读取录音数据
 */
const useAudioRecordStore = create<IAudioRecordState>()(
  devtools((set) => ({
    audioRecordData: null,
    recordStatusStore: {
      status: EAudioRecordStatus.IDLE,
      isLoading: false,
      preStatus: EAudioRecordStatus.IDLE,
      message: '',
    },

    setAudioRecordData: (data) => set({ audioRecordData: data }),

    clearAudioRecordData: () => set({ audioRecordData: null }),

    setRecordStatus: (statusData) =>
      set((state) => ({
        recordStatusStore: {
          status: statusData.status,
          isLoading: statusData.isLoading,
          preStatus:
            statusData.status === EAudioRecordStatus.SAVEING
              ? state.recordStatusStore.status
              : state.recordStatusStore.preStatus,
          message: statusData?.message || '',
        },
      })),

    reSetRecordStatus: () =>
      set({
        recordStatusStore: {
          status: EAudioRecordStatus.IDLE,
          isLoading: false,
          preStatus: EAudioRecordStatus.IDLE,
          message: '',
        },
      }),
  })),
);

export default useAudioRecordStore;

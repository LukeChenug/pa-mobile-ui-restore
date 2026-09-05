import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { IMusicItem } from '@/types/musicPlayer';

export interface IMusicStatusState {
  songId: string | null;
  type: 'music' | 'podcast';
  currentTime: number;
  status: 'playing' | 'paused';
  data: IMusicItem | null;
  playlist: IMusicItem[];
  nowMusicStatus: any | null; // 原始的音乐状态数据
}

interface IMusicStatusStore extends IMusicStatusState {
  updateMusicStatus: (status: Partial<IMusicStatusState>) => void;
  setPlaylist: (list: IMusicItem[]) => void;
  setNowMusicStatus: (status: any) => void;
  reset: () => void;
}

const initialState: IMusicStatusState = {
  songId: null,
  type: 'music',
  currentTime: 0,
  status: 'paused',
  data: null,
  playlist: [],
  nowMusicStatus: null,
};

const useMusicStatusStore = create<IMusicStatusStore>()(
  devtools(
    (set) => ({
      ...initialState,

      updateMusicStatus: (status) =>
        set((state) => ({
          ...state,
          ...status,
        })),

      setPlaylist: (list) =>
        set({
          playlist: list,
        }),

      setNowMusicStatus: (status) =>
        set((state) => {
          // 解析并更新音乐状态
          const { songId, type, currentTime, status: playStatus, data } = status;
          return {
            ...state,
            songId,
            type,
            currentTime,
            status: playStatus,
            data,
            nowMusicStatus: status,
          };
        }),

      reset: () => set(initialState),
    }),
    {
      name: 'music-status-store',
    },
  ),
);

export default useMusicStatusStore;

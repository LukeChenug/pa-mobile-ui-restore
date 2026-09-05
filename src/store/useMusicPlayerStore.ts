import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { IMusicItem, IMusicPlayerState, TPlayMode } from '@/types/musicPlayer';

// 全局单例 Audio 实例（仅 web 模式使用）
let globalAudioInstance: HTMLAudioElement | null = null;

export const getGlobalAudioInstance = (): HTMLAudioElement => {
  if (!globalAudioInstance) {
    globalAudioInstance = new Audio();
  }
  return globalAudioInstance;
};

interface IMusicPlayerStore {
  // 状态
  state: IMusicPlayerState;
  playlist: IMusicItem[];
  playMode: TPlayMode;
  currentType: 'music' | 'podcast';

  // 操作方法
  updateState: (updates: Partial<IMusicPlayerState>) => void;
  setPlaylist: (list: IMusicItem[]) => void;
  setPlayMode: (mode: TPlayMode) => void;
  setCurrentType: (type: 'music' | 'podcast') => void;
  reset: () => void;
}

const initialState = {
  state: {
    currentMusic: null,
    currentIndex: -1,
    isPlaying: false,
    isPaused: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
  } as IMusicPlayerState,
  playlist: [] as IMusicItem[],
  playMode: 'list' as TPlayMode,
  currentType: 'music' as 'music' | 'podcast',
};

const useMusicPlayerStore = create<IMusicPlayerStore>()(
  devtools(
    (set) => ({
      ...initialState,

      updateState: (updates) =>
        set((state) => ({
          state: { ...state.state, ...updates },
        })),

      setPlaylist: (list) =>
        set({
          playlist: list,
        }),

      setPlayMode: (mode) =>
        set({
          playMode: mode,
        }),

      setCurrentType: (type) =>
        set({
          currentType: type,
        }),

      reset: () => set(initialState),
    }),
    {
      name: 'music-player-store',
    },
  ),
);

export default useMusicPlayerStore;

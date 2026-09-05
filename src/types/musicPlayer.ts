/**
 * 音乐播放器类型定义
 */

export interface IMusicItem {
  songId: string;
  songName: string;
  artistName: string;
  playUrl: string;
  coverImgUrl?: string;
  duration?: number;
}

export interface IMusicPlayerState {
  currentMusic: IMusicItem | null;
  currentIndex: number;
  isPlaying: boolean;
  isPaused: boolean;
  currentTime: number;
  duration: number;
  volume: number;
}

export type TPlayMode = 'list' | 'single' | 'random';

export interface IUseMusicPlayerReturn {
  state: IMusicPlayerState;
  playlist: IMusicItem[];
  playMode: TPlayMode;
  play: (index?: number, newPlaylist?: IMusicItem[]) => void;
  pause: () => void;
  stop: () => void;
  next: () => void;
  prev: () => void;
  load: (index: number) => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setPlaylist: (list: IMusicItem[]) => void;
  setPlayMode: (mode: TPlayMode) => void;
  playMusicList: (songs: IMusicItem[], type?: 'music' | 'podcast') => Promise<void>;
  addToMusicList: (songs: IMusicItem[], type?: 'music' | 'podcast') => Promise<void>;
  toggleFloatWindow: (visible: boolean, keepPlaylist?: boolean) => Promise<void>;
}

import { history } from 'ice';
import showHojoMessage from '@/components/ui/HojoMessage';
import useAudioRecordStore from '@/store/useAudioRecordStore';
import usePaMessageStore from '@/store/usePaMessageStore';
import useMusicStatusStore from '@/store/useMusicStatusStore';
import useNativeMessageStore from '@/store/useNativeMessageStore';

export interface IWebSystemPush {
  action: string;
  params: string;
}

/**
 * 客户端调用：系统推送跳转//最后需要在layout文件注册
 * @param data
 * @returns 供客户端判断调用结果
 */

export function webSystemPush(data: string): string {
  try {
    // 解析参数
    if (!data) {
      console.error('[webSystemPush] 参数为空');
      return JSON.stringify({ code: 'error', message: 'DATA_EMPTY' });
    }
    const { action, params } = JSON.parse(data) as IWebSystemPush;

    switch (action) {
      case 'action.web.message':
        popupMessage(params);
        break;
      case 'action.pa.message':
        handlePaMessage(params);
        break;
      case 'action.music.status.current':
        handleMusicStatusCurrent(params);
        break;
      case 'action.podcast.page':
        handlePodcastPage(params);
        break;
      case 'action.music.list.play':
        handleMusicListPlay(params);
        break;
      case 'action.music.list.add':
        handleMusicListAdd(params);
        break;
      case 'action.web.navigation':
        pageRedirect(params);
        break;
      case 'action.web.audioRecord':
        handleAudioRecord(params);
        break;
      default:
        // 处理所有其他未定义的 action 类型
        handleNativeMessage(data);
        break;
    }

    return JSON.stringify({ code: 'success', message: 'success' });
  } catch (error) {
    const errorMsg = error.message || 'UNKNOWN_ERROR';
    console.log('[webSystemPush] 执行出错:', errorMsg);
    return JSON.stringify({ code: 'error', message: errorMsg });
  }
}

// 弹出消息
const popupMessage = (params: string) => {
  const { message } = JSON.parse(params);
  showHojoMessage({ content: message });
};

// 页面跳转
const pageRedirect = (params: string) => {
  const { route, id } = JSON.parse(params);

  history?.push(`${route}/${id}`);
};

// 处理录音数据
const handleAudioRecord = (params: string) => {
  try {
    const parsedParams = typeof params === 'string' ? JSON.parse(params) : params;
    // console.log('parsedParams111111', parsedParams);
    console.log('接收端侧音频数据');

    // 使用 zustand store 存储录音数据，供页面订阅使用
    const { setAudioRecordData } = useAudioRecordStore.getState();
    setAudioRecordData(parsedParams);
  } catch (error) {
    console.error('[handleAudioRecord] 解析录音数据失败:', error);
  }
};

// 处理PA消息数据
const handlePaMessage = (params: string) => {
  try {
    const parsedParams = typeof params === 'string' ? JSON.parse(params) : params;
    // console.log('parsedPaParams', parsedParams);

    // 使用 zustand store 存储PA消息数据，供页面订阅使用
    const { setLastMessage } = usePaMessageStore.getState();
    setLastMessage(parsedParams);
  } catch (error) {
    console.error('[handlePaMessage] 解析PA消息数据失败:', error);
  }
};

// 处理音乐状态数据
const handleMusicStatusCurrent = (params: string) => {
  try {
    const parsedParams = typeof params === 'string' ? JSON.parse(params) : params;
    // console.log('parsedMusicStatusParams', parsedParams);

    // 使用 zustand store 存储音乐状态数据，供页面订阅使用
    const { setNowMusicStatus } = useMusicStatusStore.getState();
    setNowMusicStatus(parsedParams);
  } catch (error) {
    console.error('[handleMusicStatusCurrent] 解析音乐状态数据失败:', error);
  }
};

// 处理播客页面跳转
const handlePodcastPage = (params: string) => {
  try {
    const parsedParams = typeof params === 'string' ? JSON.parse(params) : params;
    console.log('[handlePodcastPage] 播客页面跳转:', parsedParams);

    // 更新音乐状态
    const { setNowMusicStatus } = useMusicStatusStore.getState();
    setNowMusicStatus(parsedParams);

    // 跳转到播客页面，并将 params 作为 state 传递
    history?.push('/podcast', parsedParams);
  } catch (error) {
    console.error('[handlePodcastPage] 处理播客页面跳转失败:', error);
  }
};

// 处理播放列表设置
const handleMusicListPlay = (params: string) => {
  try {
    const parsedParams = typeof params === 'string' ? JSON.parse(params) : params;
    console.log('[handleMusicListPlay] 设置播放列表:', parsedParams);

    const { list } = parsedParams;
    if (list && Array.isArray(list)) {
      const { setPlaylist } = useMusicStatusStore.getState();
      setPlaylist(list);
    }
  } catch (error) {
    console.error('[handleMusicListPlay] 处理播放列表设置失败:', error);
  }
};

// 处理添加到播放列表
const handleMusicListAdd = (params: string) => {
  try {
    const parsedParams = typeof params === 'string' ? JSON.parse(params) : params;
    console.log('[handleMusicListAdd] 添加到播放列表:', parsedParams);

    const { list } = parsedParams;
    if (list && Array.isArray(list)) {
      const store = useMusicStatusStore.getState();
      const currentPlaylist = store.playlist || [];
      // 添加到播放列表
      const newPlaylist = [...currentPlaylist, ...list];
      store.setPlaylist(newPlaylist);
    }
  } catch (error) {
    console.error('[handleMusicListAdd] 处理添加播放列表失败:', error);
  }
};

// 处理原生消息（通用处理器）
const handleNativeMessage = (data: string) => {
  try {
    const parsedData = typeof data === 'string' ? JSON.parse(data) : data;
    // console.log('parsedNativeMessage', parsedData);

    // 使用 zustand store 存储完整的原生消息数据（包含 action 和 params），供页面订阅使用
    const { setLastNativeMessage } = useNativeMessageStore.getState();
    setLastNativeMessage({
      ...parsedData,
      timestamp: Date.now(),
    });
  } catch (error) {
    console.error('[handleNativeMessage] 解析原生消息数据失败:', error);
  }
};

import { useState, useRef, useCallback } from 'react';
import showHojoMessage from '@/components/ui/HojoMessage';
import envConfig from '@/config/env';

interface UseTextToSpeechOptions {
  samplingRate?: number;
  bufferSizeRatio?: number; // 缓冲区大小比例，默认0.2秒
}

type TVoiceOpts = { voiceId?: string; platform?: number };
interface UseTextToSpeechReturn {
  isPlaying: boolean;
  audioLoading: boolean;
  play: (text: string, opts?: TVoiceOpts) => Promise<void>;
  stop: () => void;
  cleanup: () => void;
  startStream: () => Promise<void>;
  sendStreamText: (text: string, opts?: TVoiceOpts) => void;
  endStream: (opts?: TVoiceOpts) => void;
}

export const useTextToSpeech = (options: UseTextToSpeechOptions = {}): UseTextToSpeechReturn => {
  const { samplingRate = 24000, bufferSizeRatio = 1 } = options;

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioLoading, setAudioLoading] = useState(false);

  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);
  const audioQueueRef = useRef<AudioBuffer[]>([]);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const isPlayingAudioRef = useRef(false);
  const audioCompletedRef = useRef(false);
  const sentTextRef = useRef<string>(''); // 记录已发送的文本，用于流式推送

  const bufferSize = samplingRate * bufferSizeRatio * 2; // 字节大小 (16位PCM = 2字节每样本)

  // 创建音频缓冲区
  const createAudioBuffer = useCallback(
    async (audioContext: AudioContext, pcmData: Uint8Array): Promise<AudioBuffer> => {
      // 将二进制PCM数据转换为16位有符号整数，然后归一化到-1到1范围
      const sampleCount = Math.floor(pcmData.length / 2);
      const audioBuffer = audioContext.createBuffer(1, sampleCount, samplingRate);
      const channelData = audioBuffer.getChannelData(0);

      const dataView = new DataView(pcmData.buffer, pcmData.byteOffset, pcmData.length);
      for (let i = 0; i < sampleCount; i++) {
        const sample = dataView.getInt16(i * 2, true); // little-endian
        channelData[i] = sample / 32768.0;
      }

      return audioBuffer;
    },
    [samplingRate],
  );

  // 清理音频资源
  const cleanupAudio = useCallback(() => {
    if (currentSourceRef.current) {
      try {
        currentSourceRef.current.stop();
      } catch (e) {
        // ignore
      }
      currentSourceRef.current = null;
    }

    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    audioQueueRef.current = [];
    isPlayingAudioRef.current = false;
    audioCompletedRef.current = false;
    sentTextRef.current = '';
  }, []);

  // 重置状态
  const resetAudioState = useCallback(() => {
    setIsPlaying(false);
    setAudioLoading(false);
    isPlayingRef.current = false;
    cleanupAudio();
  }, [cleanupAudio]);

  // 音频播放逻辑
  const playNextChunk = useCallback(async () => {
    if (!isPlayingRef.current || !audioContextRef.current) {
      return;
    }

    if (audioQueueRef.current.length > 0) {
      try {
        const audioBuffer = audioQueueRef.current.shift()!;
        const source = audioContextRef.current.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContextRef.current.destination);

        currentSourceRef.current = source;
        isPlayingAudioRef.current = true;

        source.onended = () => {
          currentSourceRef.current = null;
          isPlayingAudioRef.current = false;

          if (isPlayingRef.current) {
            playNextChunk();
          }
        };

        source.start();
      } catch (error) {
        console.error('播放音频块失败:', error);
        resetAudioState();
      }
    } else {
      if (audioCompletedRef.current) {
        resetAudioState();
      } else {
        setTimeout(() => {
          if (isPlayingRef.current && !isPlayingAudioRef.current) {
            playNextChunk();
          }
        }, 50);
      }
    }
  }, [resetAudioState]);

  // 初始化WebSocket连接（统一的WebSocket创建和处理逻辑）
  const initializeWebSocket = useCallback(
    (onOpenCallback?: () => void) => {
      audioContextRef.current = new AudioContext();

      const ws = new WebSocket(`${envConfig.wssHost}/omniasst-voice/common/tts`);
      ws.binaryType = 'arraybuffer';
      wsRef.current = ws;

      let pcmBuffer: Uint8Array = new Uint8Array(0);
      let audioStreamStarted = false;

      // 缓冲区合并函数
      const appendBuffer = (buffer1: Uint8Array, buffer2: Uint8Array): Uint8Array => {
        const tmp = new Uint8Array(buffer1.length + buffer2.length);
        tmp.set(buffer1, 0);
        tmp.set(buffer2, buffer1.length);
        return tmp;
      };

      ws.onopen = () => {
        if (onOpenCallback) {
          onOpenCallback();
        }
      };

      ws.onmessage = async (event) => {
        try {
          // 检查是否是二进制消息
          if (event.data instanceof ArrayBuffer) {
            // 处理二进制音频数据
            if (!audioStreamStarted || !isPlayingRef.current || !audioContextRef.current) {
              return;
            }

            // 首次接收音频时，设置加载完成
            if (audioLoading) {
              setAudioLoading(false);
            }

            try {
              // 直接使用二进制数据
              const audioChunk = new Uint8Array(event.data);

              // 合并到总的PCM数据中
              pcmBuffer = appendBuffer(pcmBuffer, audioChunk);

              // 将缓冲区数据分块加入播放队列
              while (pcmBuffer.length >= bufferSize && audioContextRef.current && isPlayingRef.current) {
                const chunk = pcmBuffer.slice(0, bufferSize);
                const audioBuffer = await createAudioBuffer(audioContextRef.current, chunk);
                audioQueueRef.current.push(audioBuffer);
                pcmBuffer = pcmBuffer.slice(bufferSize);

                if (!isPlayingAudioRef.current) {
                  playNextChunk();
                }
              }
            } catch (error) {
              console.error('处理二进制音频块失败:', error);
            }
            return;
          }

          // 处理JSON消息
          const data = JSON.parse(event.data);

          // 处理音频流标志
          if (data.event === 'BACK_COMMON_TTS_FLAG') {
            const { finishFlag } = data.payload.pdata;

            if (finishFlag === 'START') {
              audioStreamStarted = true;
            } else if (finishFlag === 'FINISH') {
              // 处理剩余的PCM数据
              if (pcmBuffer.length > 0 && audioContextRef.current && isPlayingRef.current) {
                try {
                  const audioBuffer = await createAudioBuffer(audioContextRef.current, pcmBuffer);
                  audioQueueRef.current.push(audioBuffer);
                } catch (error) {
                  console.error('处理最后音频块失败:', error);
                }
              }

              audioCompletedRef.current = true;
              audioStreamStarted = false;

              if (!isPlayingAudioRef.current) {
                playNextChunk();
              }

              ws.close();
            }
          }
          // 处理错误消息
          else if (data.event === 'BACK_ERROR') {
            const { errorCode, errorMessage, stage } = data.payload.pdata;
            console.error('WebSocket错误:', errorCode, errorMessage, stage);

            let displayMessage = errorMessage || '语音播放失败';
            if (errorCode === 'ILLEGAL_ARGUMENT') {
              displayMessage = `参数错误：${errorMessage}`;
            } else if (errorCode === 'GENERAL_ERROR') {
              displayMessage = `TTS服务错误：${errorMessage}`;
            } else if (errorCode === 'UNSUPPORTED_OPERATION') {
              displayMessage = `不支持的操作：${errorMessage}`;
            }

            showHojoMessage({ content: displayMessage });
            resetAudioState();
            ws.close();
          }
        } catch (error) {
          console.error('解析WebSocket消息失败:', error);
          resetAudioState();
        }
      };

      ws.onerror = (error) => {
        console.error('WebSocket错误:', error);
        showHojoMessage({ content: '语音服务连接失败' });
        resetAudioState();
      };

      ws.onclose = (event) => {
        wsRef.current = null;
      };
    },
    [audioLoading, bufferSize, createAudioBuffer, playNextChunk, resetAudioState],
  );

  // 停止播放
  const stop = useCallback(() => {
    isPlayingRef.current = false;

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.close();
    }

    resetAudioState();
  }, [resetAudioState]);

  // 播放文本（一次性发送完整文本）
  const play = useCallback(
    async (text: string, opts?: TVoiceOpts) => {
      if (audioLoading || !text.trim()) return;

      if (isPlaying) {
        stop();
        return;
      }

      try {
        setAudioLoading(true);
        setIsPlaying(true);
        isPlayingRef.current = true;
        audioCompletedRef.current = false;

        // 初始化WebSocket，连接成功后发送完整文本
        initializeWebSocket(() => {
          const ttsRequest = {
            event: 'REQ_TTS_TEXT',
            payload: {
              pdata: {
                text: text,
                isEnd: 1, // 一次性发送完整文本，标记为结束
                ...(opts || {}),
              },
            },
          };
          wsRef.current?.send(JSON.stringify(ttsRequest));
        });
      } catch (error) {
        console.error('语音播放失败:', error);
        showHojoMessage({ content: '语音播放失败' });
        resetAudioState();
      }
    },
    [audioLoading, isPlaying, initializeWebSocket, resetAudioState, stop],
  );

  // 清理资源（用于组件卸载）
  const cleanup = useCallback(() => {
    stop();
  }, [stop]);

  // 开始流式播放
  const startStream = useCallback(async () => {
    if (audioLoading) {
      console.log('❌ 音频正在加载中，跳过');
      return;
    }

    // 如果已经有连接且状态正常，不重复创建
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      return;
    }

    // 如果正在播放，先停止
    if (isPlaying) {
      stop();
      // 等待一小段时间确保清理完成
      await new Promise((resolve) => setTimeout(resolve, 100));
    }

    try {
      setAudioLoading(true);
      setIsPlaying(true);
      isPlayingRef.current = true;
      audioCompletedRef.current = false;
      sentTextRef.current = '';

      // 初始化WebSocket，连接成功后设置加载完成
      initializeWebSocket(() => {
        setAudioLoading(false);
      });
    } catch (error) {
      console.error('流式语音播放失败:', error);
      showHojoMessage({ content: '语音播放失败' });
      resetAudioState();
    }
  }, [audioLoading, isPlaying, initializeWebSocket, resetAudioState, stop]);

  // 发送流式文本（增量）
  const sendStreamText = useCallback((text: string, opts?: TVoiceOpts) => {
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      console.warn('❌ WebSocket未连接，无法发送文本');
      return;
    }

    if (!text || text === sentTextRef.current) {
      return; // 文本为空或没有新增内容
    }

    // 计算新增的文本部分
    const newText = text.slice(sentTextRef.current.length);
    if (!newText) {
      return;
    }

    // 发送TTS文本请求（流式，不标记结束）
    const ttsRequest = {
      event: 'REQ_TTS_TEXT',
      payload: {
        pdata: {
          text: newText,
          isEnd: 0,
          ...(opts || {}), // 流式模式，未结束
        },
      },
    };

    wsRef.current.send(JSON.stringify(ttsRequest));
    sentTextRef.current = text; // 更新已发送的文本
  }, []);

  // 结束流式播放
  const endStream = useCallback((opts) => {
    if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
      console.warn('❌ WebSocket未连接，无法结束流');
      return;
    }

    // 发送结束标记
    const ttsRequest = {
      event: 'REQ_TTS_TEXT',
      payload: {
        pdata: {
          text: '',
          isEnd: 1, // 标记结束
          ...(opts || {}),
        },
      },
    };

    wsRef.current.send(JSON.stringify(ttsRequest));
  }, []);

  return {
    isPlaying,
    audioLoading,
    play,
    stop,
    cleanup,
    startStream,
    sendStreamText,
    endStream,
  };
};

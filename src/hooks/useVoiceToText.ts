import { useState, useRef } from 'react';
import showHojoMessage from '@/components/ui/HojoMessage';
import { generateUID } from '@/utils';
import { cozeTokenGet } from '@/utils/api/user';
import { getOmniToken } from '@/pages/chat/utils';

interface VoiceToTextAPI {
  (params: { params: FormData }): Promise<any>;
}

interface IMessage {
  id: string;
  type: 'user' | 'assistant';
  contents: any[]; // 使用 contents 数组格式
  timestamp: number;
  isLoading?: boolean;
  isEnded?: boolean;
}

interface UseVoiceToTextOptions {
  setMessages: React.Dispatch<React.SetStateAction<IMessage[]>> | null;
  onTextConverted: (text: string) => void;
  voiceToTextAPI: VoiceToTextAPI;
  apiConfig?: {
    fileFieldName?: string;
    persistent?: string;
    lang?: string;
    filename?: string;
  };
  responseParser?: (response: any) => {
    success: boolean;
    text?: string;
    error?: string;
  };
}

const defaultResponseParser = (response: any) => ({
  success: response?.data?.resCode === 'OK',
  text: response?.data?.resContent?.trim(),
  error: response?.data?.resMessage || '未知错误',
});

export const useVoiceToText = ({
  setMessages,
  onTextConverted,
  voiceToTextAPI,
  apiConfig = {},
  responseParser = defaultResponseParser,
}: UseVoiceToTextOptions) => {
  const { fileFieldName = 'file', persistent = 'true', lang = 'unknown', filename = 'recording' } = apiConfig;
  const [isConverting, setIsConverting] = useState(false);
  const currentUserMessageIdRef = useRef<string>(''); // 保存当前正在转换的用户消息ID
  const isAbortedRef = useRef(false); // 标记是否已被中止

  const convertVoiceToText = async (audioBlob: Blob) => {
    setIsConverting(true);
    isAbortedRef.current = false; // 重置中止状态

    const userMessage: IMessage = {
      id: `user_${Date.now()}`,
      type: 'user',
      contents: [], // 初始为空，等待 ASR 结果
      timestamp: Date.now(),
      isLoading: true,
      isEnded: false,
    };

    // 保存消息ID
    currentUserMessageIdRef.current = userMessage.id;

    // 如果 setMessages 存在，则在当前页面显示转换中的消息
    if (setMessages) {
      setMessages((prev) => [...prev, userMessage]);
    }

    const cancelMessage = () => {
      if (setMessages) {
        setMessages((prev) => prev.filter((msg) => msg.id !== userMessage.id));
      }
    };

    try {
      const formData = new FormData();
      formData.append(fileFieldName, audioBlob, `${filename}-${generateUID()}.wav`);
      // formData.append('persistent', persistent);
      // formData.append('lang', lang);

      const response = await voiceToTextAPI({ params: formData });

      // 检查是否已被中止
      if (isAbortedRef.current) {
        console.log('语音转文字已被中止');
        cancelMessage();
        setIsConverting(false);
        return;
      }

      console.log('voiceToTextAPI-response', response, response.status);

      const { success, text, error } = responseParser(response);

      if (response.status === 401) {
        getOmniToken();
      }

      if (success) {
        if (text) {
          if (setMessages) {
            setMessages((prev) =>
              prev.map((msg) =>
                (msg.id === userMessage.id
                  ? {
                      ...msg,
                      contents: [
                        {
                          type: 'text',
                          text: text,
                        },
                      ],
                      isLoading: false,
                      isEnded: true,
                    }
                  : msg),
              ),
            );
          }
          onTextConverted(text);
        } else {
          cancelMessage();
          showHojoMessage({ content: '未检测到语音输入' });
        }
      } else {
        // const errorMsg = `[语音消息] 转换失败: ${error}`;
        cancelMessage();
        showHojoMessage({ content: '语音转文字失败，请重试' });
      }
    } catch (error) {
      // 检查是否已被中止
      if (isAbortedRef.current) {
        console.log('语音转文字已被中止（catch）');
        cancelMessage();
        setIsConverting(false);
        return;
      }

      // const errorMsg = `[语音消息] 转换失败: ${(error as Error).message || '未知错误'}`;
      cancelMessage();
      showHojoMessage({ content: '语音转文字失败，请重试' });
    } finally {
      if (!isAbortedRef.current) {
        setIsConverting(false);
        currentUserMessageIdRef.current = '';
      }
    }
  };

  // 新增：取消语音转文字
  const cancelVoiceToText = () => {
    if (isConverting && currentUserMessageIdRef.current) {
      isAbortedRef.current = true;
      setIsConverting(false);

      // 删除正在转换的用户消息
      if (setMessages) {
        setMessages((prev) => prev.filter((msg) => msg.id !== currentUserMessageIdRef.current));
      }

      currentUserMessageIdRef.current = '';
      showHojoMessage({ content: '已取消发送' });
    }
  };

  return { convertVoiceToText, isConverting, cancelVoiceToText };
};

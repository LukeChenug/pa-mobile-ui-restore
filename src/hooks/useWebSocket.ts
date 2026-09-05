import { useRef, useCallback, useState, useEffect } from 'react';

export enum ESocketStatus {
  CONNECTING = 'connecting',
  OPEN = 'open',
  CLOSING = 'closing',
  CLOSED = 'closed',
  ERROR = 'error',
}

export interface IWebSocketProps {
  url: string;
  heartbeatMessage?: string;
  closeSocketMessage?: string;
  onMessage?: (message: any) => void;
  onError?: (error: any) => void;
  onClose?: () => void;
  onOpen?: () => void;
  onInit?: () => void; // 初始化时执行的操作（只执行一次）
}

export const useWebSocket = (socketParams: IWebSocketProps) => {
  const { heartbeatMessage, closeSocketMessage } = socketParams;
  const [lastMessage, setLastMessage] = useState<any>(null);
  const [socketStatus, setSocketStatus] = useState<ESocketStatus>(ESocketStatus.CLOSED);
  const socketRef = useRef<WebSocket | null>(null);

  // 心跳计时器（浏览器环境返回 number）
  const heartbeatTimer = useRef<number | null>(null);
  // 用 ref 保存最新的状态，避免闭包取到过期的 socketStatus
  const statusRef = useRef<ESocketStatus>(socketStatus);

  const clearHeartbeat = useCallback(() => {
    if (heartbeatTimer.current !== null) {
      clearTimeout(heartbeatTimer.current);
      heartbeatTimer.current = null;
    }
  }, []);

  // 重置心跳计时器：10s 内无消息发送才触发心跳
  const resetHeartbeat = useCallback(() => {
    clearHeartbeat();
    heartbeatTimer.current = window.setTimeout(() => {
      if (socketRef.current && statusRef.current === ESocketStatus.OPEN) {
        socketRef.current.send(heartbeatMessage || JSON.stringify({ type: 'ping' }));
        // 发送后继续等待下一个 10s
        resetHeartbeat();
      }
    }, 10000);
  }, [clearHeartbeat]);

  const sendMessage = useCallback(
    (message: any) => {
      // 直接从 refs 取最新值，避免依赖 state 导致函数不稳定或闭包过期
      if (!socketRef.current || statusRef.current === ESocketStatus.CLOSED || statusRef.current === ESocketStatus.ERROR) return;
      try {
        socketRef.current.send(JSON.stringify(message));
        // 发送消息后重置心跳计时
        resetHeartbeat();
      } catch (err) {
        // 可选：在发送失败时做些容错或上报
        console.error('websocket send error', err);
      }
    },
    [resetHeartbeat],
  );

  const createSocket = useCallback(() => {
    const { url } = socketParams;
    if (!url) return;
    // 如果已有连接，先关闭（可选）
    if (socketRef.current) {
      try {
        socketRef.current.close();
      } catch (e) {
        // ignore
      }
    }

    const ws = new WebSocket(url);
    socketRef.current = ws;
    setSocketStatus(ESocketStatus.CONNECTING);

    ws.onopen = (ev) => {
      setSocketStatus(ESocketStatus.OPEN);
      socketParams.onOpen?.();

      socketParams.onInit?.();
      resetHeartbeat();
    };

    ws.onmessage = (event) => {
      socketParams.onMessage?.(event);
      try {
        const data = JSON.parse(event.data);
        setLastMessage(data);
      } catch (e) {
        console.log('error', e);
      }
    };

    ws.onerror = (event) => {
      setSocketStatus(ESocketStatus.ERROR);
      socketParams.onError?.(event);
    };

    ws.onclose = () => {
      socketParams.onClose?.();
      setSocketStatus(ESocketStatus.CLOSED);
      socketRef.current = null;
      clearHeartbeat();
      // 如果你想在断开后，下次重连时重新执行 onInit，把下面这行取消注释：
      // initedRef.current = false;
    };
  }, [resetHeartbeat, clearHeartbeat, socketParams?.url]);

  const closeSocket = useCallback(() => {
    if (!socketRef.current || statusRef.current != ESocketStatus.OPEN) return;
    socketRef.current.send(closeSocketMessage || JSON.stringify({ type: 'stop' }));
    setSocketStatus(ESocketStatus.CLOSING);
    clearHeartbeat();
    socketRef.current.close();
  }, [clearHeartbeat]);

  useEffect(() => {
    statusRef.current = socketStatus;
  }, [socketStatus]);

  // 卸载清理
  useEffect(() => {
    return () => {
      clearHeartbeat();
      socketRef.current?.close();
    };
  }, [socketParams?.url]);

  return {
    createSocket,
    sendMessage,
    closeSocket,
    socket: socketRef.current,
    socketStatus: socketStatus,
    setSocketStatus: setSocketStatus,
    lastMessage,
  };
};

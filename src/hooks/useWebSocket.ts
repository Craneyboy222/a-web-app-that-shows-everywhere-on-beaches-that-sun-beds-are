import { useState, useEffect } from 'react';

interface WebSocketHook {
  message: string | null;
  sendMessage: (msg: string) => void;
}

export const useWebSocket = (url: string): WebSocketHook => {
  const [message, setMessage] = useState<string | null>(null);
  const [ws, setWs] = useState<WebSocket | null>(null);

  useEffect(() => {
    const webSocket = new WebSocket(url);
    webSocket.onmessage = (event) => setMessage(event.data);

    setWs(webSocket);
    return () => webSocket.close();
  }, [url]);

  const sendMessage = (msg: string) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(msg);
    }
  };

  return { message, sendMessage };
};
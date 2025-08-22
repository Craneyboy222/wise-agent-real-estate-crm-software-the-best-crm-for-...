import { useState, useEffect, useRef } from 'react';

export const useWebSocket = (url: string) => {
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const socket = new WebSocket(url);
    socketRef.current = socket;

    socket.onmessage = (event) => setMessage(event.data);
    socket.onerror = (err) => setError('WebSocket error');

    return () => {
      socket.close();
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    socketRef.current?.send(msg);
  };

  return { message, error, sendMessage };
};
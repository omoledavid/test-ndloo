import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { io, Socket } from "socket.io-client";

const baseWebsocketUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL as string;

interface SocketContextType {
  socket: Socket | null;
  connected: boolean;
  on: (event: string, callback: (...args: any[]) => void) => () => void;
  emit: (event: string, ...args: any[]) => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const SocketProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const newSocket: Socket = io(baseWebsocketUrl, {
      autoConnect: true,
      // transports: ["websocket", "polling", "webtransport"],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      timeout: 20000,
    });
    // const newSocket: Socket = io(baseWebsocketUrl, { autoConnect: true });
    setSocket(newSocket);

    const handleConnect = () => {
      console.log("connected");
      setConnected(true);
    };
    const handleDisconnect = () => setConnected(false);
    const handleConnectError = (err: any) => {
      console.error("Socket connect error:", err.message);
    };

    newSocket.on("connect", handleConnect);
    newSocket.on("disconnect", handleDisconnect);
    newSocket.on("connect_error", handleConnectError);

    return () => {
      newSocket.off("connect", handleConnect);
      newSocket.off("disconnect", handleDisconnect);
      newSocket.off("connect_error", handleConnectError);
      newSocket.disconnect();
      setConnected(false);
      setSocket(null);
    };
  }, []);

  const on = useCallback(
    (event: string, callback: (...args: any[]) => void) => {
      socket?.on(event, callback);
      return () => {
        socket?.off(event, callback);
      };
    },
    [socket]
  );

  const emit = useCallback(
    (event: string, ...args: any[]) => {
      socket?.emit(event, ...args);
    },
    [socket]
  );

  const value = { socket, connected, on, emit };

  return (
    <SocketContext.Provider value={value}>{children}</SocketContext.Provider>
  );
};

export default function useSocket() {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error("useSocket must be used within a SocketProvider");
  }
  return context;
}

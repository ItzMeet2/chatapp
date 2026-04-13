import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    const newSocket = io('http://localhost:3001', {
      autoConnect: false
    });
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  const connectSocket = (userId) => {
    if (socket) {
      socket.connect();
      socket.emit('user-online', userId);
      
      socket.on('online-users', (users) => {
        setOnlineUsers(users);
      });
    }
  };

  const disconnectSocket = () => {
    if (socket) {
      socket.disconnect();
    }
  };

  return (
    <SocketContext.Provider value={{ 
      socket, 
      onlineUsers, 
      connectSocket, 
      disconnectSocket 
    }}>
      {children}
    </SocketContext.Provider>
  );
};
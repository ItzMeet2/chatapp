import React, { useState, useEffect } from 'react';
import ChatSidebar from '../components/ChatSidebar';
import ChatWindow from '../components/ChatWindow';
import { useSocket } from '../context/SocketContext';
import '../styles/Chat.css';

const Chat = ({ setIsAuthenticated, currentUser }) => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats, setChats] = useState([]);
  const [messages, setMessages] = useState({});
  const { socket, connectSocket, disconnectSocket } = useSocket();

  useEffect(() => {
    if (currentUser) {
      connectSocket(currentUser.id);
      loadChats();
    }

    return () => {
      disconnectSocket();
    };
  }, [currentUser]);

  useEffect(() => {
    if (socket) {
      socket.on('new-message', (message) => {
        setMessages(prev => ({
          ...prev,
          [message.chatId]: [...(prev[message.chatId] || []), message]
        }));
      });

      return () => {
        socket.off('new-message');
      };
    }
  }, [socket]);

  const loadChats = () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const otherUsers = users.filter(user => user.id !== currentUser.id);
    setChats(otherUsers.map(user => ({
      id: user.id,
      name: user.username,
      avatar: user.avatar,
      lastMessage: 'Start a conversation',
      time: '',
      isOnline: false
    })));
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    disconnectSocket();
    setIsAuthenticated(false);
  };

  const sendMessage = (messageText, file = null) => {
    if (!selectedChat) return;

    const message = {
      id: Date.now(),
      text: messageText,
      file: file,
      sender: currentUser.id,
      chatId: selectedChat.id,
      timestamp: new Date().toISOString()
    };

    if (socket) {
      socket.emit('send-message', message);
    }

    setMessages(prev => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), message]
    }));
  };

  return (
    <div className="chat-container">
      <ChatSidebar 
        chats={chats}
        selectedChat={selectedChat}
        setSelectedChat={setSelectedChat}
        onLogout={handleLogout}
        currentUser={currentUser}
      />
      <ChatWindow 
        selectedChat={selectedChat}
        messages={messages[selectedChat?.id] || []}
        onSendMessage={sendMessage}
        currentUser={currentUser}
      />
    </div>
  );
};

export default Chat;
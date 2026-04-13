import React, { useState } from 'react';
import { FiSearch, FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import '../styles/ChatSidebar.css';

const ChatSidebar = ({ chats, selectedChat, setSelectedChat, onLogout, currentUser }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { isDark, toggleTheme } = useTheme();

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="user-info">
          <div className="user-avatar">{currentUser?.avatar}</div>
          <span>{currentUser?.username}</span>
        </div>
        <div className="header-actions">
          <button onClick={toggleTheme} className="theme-btn">
            {isDark ? <FiSun /> : <FiMoon />}
          </button>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </div>
      <div className="search-container">
        <FiSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search chats..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      <div className="chat-list">
        {filteredChats.map(chat => (
          <div 
            key={chat.id}
            className={`chat-item ${selectedChat?.id === chat.id ? 'active' : ''}`}
            onClick={() => setSelectedChat(chat)}
          >
            <div className="chat-avatar-container">
              <div className="chat-avatar">{chat.avatar}</div>
              {chat.isOnline && <div className="online-indicator"></div>}
            </div>
            <div className="chat-info">
              <div className="chat-name">{chat.name}</div>
              <div className="chat-last-message">{chat.lastMessage}</div>
            </div>
            <div className="chat-time">{chat.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatSidebar;
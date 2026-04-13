import React, { useState, useRef, useEffect } from 'react';
import { FiPaperclip, FiSmile, FiSend } from 'react-icons/fi';
import EmojiPicker from 'emoji-picker-react';
import '../styles/ChatWindow.css';

const ChatWindow = ({ selectedChat, messages, onSendMessage, currentUser }) => {
  const [message, setMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
      setShowEmojiPicker(false);
    }
  };

  const handleEmojiClick = (emojiObject) => {
    setMessage(prev => prev + emojiObject.emoji);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        onSendMessage(`📎 ${file.name}`, {
          name: file.name,
          type: file.type,
          data: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (!selectedChat) {
    return (
      <div className="chat-window">
        <div className="no-chat-selected">
          <h3>Select a chat to start messaging</h3>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-avatar-container">
          <div className="chat-avatar">{selectedChat.avatar}</div>
          {selectedChat.isOnline && <div className="online-indicator"></div>}
        </div>
        <div className="chat-info">
          <h3>{selectedChat.name}</h3>
          <span className="status">{selectedChat.isOnline ? 'Online' : 'Offline'}</span>
        </div>
      </div>
      <div className="messages-container">
        {messages.map(msg => (
          <div key={msg.id} className={`message ${msg.sender === currentUser.id ? 'me' : 'other'}`}>
            <div className="message-content">
              {msg.file ? (
                <div className="file-message">
                  <FiPaperclip />
                  <span>{msg.text}</span>
                </div>
              ) : (
                <span>{msg.text}</span>
              )}
              <span className="message-time">{formatTime(msg.timestamp)}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="message-input-container">
        {showEmojiPicker && (
          <div className="emoji-picker">
            <EmojiPicker onEmojiClick={handleEmojiClick} />
          </div>
        )}
        <form onSubmit={handleSendMessage} className="message-input-form">
          <button 
            type="button" 
            className="file-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <FiPaperclip />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
          <input
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="message-input"
          />
          <button 
            type="button" 
            className="emoji-btn"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          >
            <FiSmile />
          </button>
          <button type="submit" className="send-btn">
            <FiSend />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
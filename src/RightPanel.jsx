import { IconButton } from '@mui/material';
import React, { useState } from 'react';
import { IoMdMore } from "react-icons/io"; 

const RightPanel = ({ selectedChat }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { text: newMessage, time: new Date().toLocaleTimeString() }]);
      setNewMessage('');
    }
  };

  if (!selectedChat) {
    return <div className="right-panel">Select a chat to view messages</div>;
  }

  return (
    <div className="right-panel">
      <div className="chat-header">
            <span>{selectedChat.name}</span>
            <IconButton className="more-options">
            <IoMdMore />
            </IconButton>
        </div>
      <div className="chat-body">
        {messages.map((msg, index) => (
          <div key={index} className="chat-message">
            <div>{msg.text}</div>
            <div className='chat-Time'>{msg.time}</div>
          </div>
        ))}
      </div>
      <div className="chat-footer">
        <input
          type="text"
          placeholder="Type a message"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );
};

export default RightPanel;

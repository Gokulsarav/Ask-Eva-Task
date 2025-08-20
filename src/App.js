import React, { useState } from 'react';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';
import './App.css';

const App = () => {
  const [selectedChat, setSelectedChat] = useState(null);

  const contacts = [
    { name: 'Gokul', message: 'reg', date: '21/01/2025' },
    { name: 'Ajay Kumar', message: 'Zz', date: '20/01/2025' },
    { name: 'Ananthu.Ap', message: 'Here your phone sale', date: '19/01/2025' },
    { name: 'Subbash', message: 'Make your messages personal using...', date: '18/01/2025' },
  ];


  return (
    <div className="app">
      <LeftPanel contacts={contacts} setSelectedChat={setSelectedChat}/>
      <RightPanel selectedChat={selectedChat} />
    </div>
  );
};

export default App;

import React, { useState } from 'react';
import { DatePicker, Input } from 'antd';  // Import Input component from Ant Design
import { Box, IconButton } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { SearchOutlined } from '@ant-design/icons';  // Import Ant Design's Search Icon

const LeftPanel = ({ contacts, setSelectedChat }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredContactsDate, setFilteredContactsDate] = useState([]);
    const [selectedDate, setSelectedDate] = useState(null);

    const handleFilterClick = (date) => {
        setSelectedDate(date);
        if (date) {
            const selectedDateString = date.toDate().toDateString();

            const filteredByDate = contacts.filter(contact =>
                new Date(contact.date).toDateString() === selectedDateString
            );
            setFilteredContactsDate(filteredByDate);
        } else {
            setFilteredContactsDate([]);
        }
    };

    const filteredContacts = (selectedDate ? filteredContactsDate : contacts).filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="left-panel">
            <div className="search-container">
                <Input
                    prefix={<SearchOutlined />}  // Add search icon as prefix
                    placeholder="Search or start new chat"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="filter-icon">
                    <DatePicker
                        className="dateEdit"
                        onChange={handleFilterClick}
                    />
                </button>
            </div>
            <ul>
                {filteredContacts.map((contact, index) => (
                    <li key={index} onClick={() => setSelectedChat(contact)}>
                        <div className="contact-info">
                            <div>
                                <div>{contact.name}</div>
                                <div>{contact.message}</div>
                                <div>{contact.date}</div>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>

            <div className="arrow-box-container">
                <IconButton className="arrow left-arrow">
                    <ArrowBackIcon />
                </IconButton>
                <Box className="box">
                    1
                </Box>
                <IconButton className="arrow right-arrow">
                    <ArrowForwardIcon />
                </IconButton>
            </div>
        </div>
    );
};

export default LeftPanel;

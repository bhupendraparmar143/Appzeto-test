import { useState } from "react";

import Sidebar from "../components/Sidebar";
import ChatBox from "../components/ChatBox";

import "./ChatPage.css";

const ChatPage = () => {

    const [selectedChat, setSelectedChat] =
        useState(null);
    const [notifications, setNotifications] =
        useState([]);
    return (
        <div className="chat-container">

            <Sidebar
                selectedChat={selectedChat}
                setSelectedChat={setSelectedChat}
                 notifications={notifications}
            />

            <ChatBox
                selectedChat={selectedChat}
                setNotifications={setNotifications}
            />

        </div>
    );
};

export default ChatPage;
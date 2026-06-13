import { useEffect, useState } from "react";

import API from "../api/axios";
import authHeader from "../api/authHeader";
import GroupModal from "./GroupModal";
import "./Sidebar.css";

const Sidebar = ({
    selectedChat,
    setSelectedChat,
    notifications,
}) => {

    const [chats, setChats] = useState([]);

    const fetchChats = async () => {

        try {

            const res = await API.get(
                "/chat",
                authHeader()
            );

            setChats(res.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchChats();
    }, []);

    return (
        <div className="sidebar">

            {/* HEADER */}
            <div className="sidebar-header">

                <h2>Welcome,
                    {
                        JSON.parse(
                            localStorage.getItem("user")
                        )?.name
                    }
                </h2>

            </div>


            {/* ACTION BUTTONS */}
            <div className="sidebar-actions">

                <GroupModal fetchChats={fetchChats} />

                <button
                    className="logout-btn"
                    onClick={() => {

                        localStorage.clear();

                        window.location.href = "/";

                    }}
                >
                    Logout
                </button>

            </div>


            {/* CHAT LIST */}
            <div className="chat-list">

                {
                    chats.map((chat) => {

                        const otherUser =
                            chat.users.find(
                                (u) =>
                                    u._id !==
                                    JSON.parse(
                                        localStorage.getItem("user")
                                    )._id
                            );

                        return (
                            <div
                                key={chat._id}
                                className={
                                    selectedChat?._id ===
                                        chat._id
                                        ? "chat-user active-chat"
                                        : "chat-user"
                                }
                                onClick={() =>
                                    setSelectedChat(chat)
                                }
                            >

                                <div className="chat-info">

                                    <span className="chat-name">

                                        {
                                            chat.isGroupChat
                                                ? chat.chatName
                                                : otherUser?.name
                                        }

                                    </span>

                                    {
                                        notifications?.some(
                                            (n) =>
                                                n.chat._id ===
                                                chat._id
                                        ) && (
                                            <span className="badge">
                                                New
                                            </span>
                                        )
                                    }

                                </div>

                            </div>
                        );
                    })
                }

            </div>

        </div>
    );
};

export default Sidebar;
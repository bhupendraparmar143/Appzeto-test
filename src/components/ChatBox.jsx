import {
    useEffect,
    useState,
} from "react";

import API from "../api/axios";
import authHeader from "../api/authHeader";

import MessageBubble from "./MessageBubble";

import "./ChatBox.css";

import socket from "../socket/socket";
import { useRef } from "react";
const ChatBox = ({
    selectedChat,
    setNotifications,
}) => {
    const messagesEndRef = useRef(null);

    const [socketConnected, setSocketConnected] =
        useState(false);

    const [messages, setMessages] =
        useState([]);

    const [content, setContent] =
        useState("");

    const storedUser =
        localStorage.getItem("user");

    const user = storedUser
        ? JSON.parse(storedUser)
        : null;


    // SOCKET SETUP
    useEffect(() => {

        if (user) {
            socket.emit("setup", user);
        }

        socket.on("connected", () => {
            setSocketConnected(true);
        });

    }, []);


    // JOIN CHAT ROOM
    useEffect(() => {

        if (selectedChat) {

            socket.emit(
                "join chat",
                selectedChat._id
            );

        }

    }, [selectedChat]);
    useEffect(() => {

        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });

    }, [messages]);

    // RECEIVE REAL-TIME MESSAGE
    useEffect(() => {

        socket.on(
            "message received",
            (newMessage) => {

                // DIFFERENT CHAT
                if (
                    !selectedChat ||
                    selectedChat._id !==
                    newMessage.chat._id
                ) {

                    setNotifications((prev) => {

                        const exists = prev.find(
                            (n) =>
                                n._id === newMessage._id
                        );

                        if (exists) return prev;

                        return [
                            newMessage,
                            ...prev,
                        ];
                    });

                } else {

                    // SAME CHAT
                    setMessages((prev) => {

                        const exists = prev.find(
                            (msg) =>
                                msg._id === newMessage._id
                        );

                        if (exists) return prev;

                        return [
                            ...prev,
                            newMessage,
                        ];
                    });

                }

            }
        );

        return () => {
            socket.off("message received");
        };

    }, [selectedChat]);


    // FETCH MESSAGES
    const fetchMessages = async () => {

        if (!selectedChat) return;

        try {

            const res = await API.get(
                `/message/${selectedChat._id}`,
                authHeader()
            );

            setMessages(res.data);

        } catch (error) {
            console.log(error);
        }
    };


    // SEND MESSAGE
    const sendMessage = async () => {

        if (!content) return;

        try {

            const res = await API.post(
                "/message",
                {
                    content,
                    chatId: selectedChat._id,
                },
                authHeader()
            );

            setMessages((prev) => {

                const exists = prev.find(
                    (msg) =>
                        msg._id === res.data._id
                );

                if (exists) return prev;

                return [
                    ...prev,
                    res.data,
                ];
            });

            socket.emit(
                "new message",
                res.data
            );

            setContent("");

        } catch (error) {
            console.log(error);
        }
    };


    // FETCH WHEN CHAT CHANGES
    useEffect(() => {
        fetchMessages();
    }, [selectedChat]);


    if (!selectedChat) {
        return (
            <div className="chatbox">
                <h2>Select a chat</h2>
            </div>
        );
    }

    return (
        <div className="chatbox">

            <div className="chat-header">

                <h2>

                    {
                        selectedChat.isGroupChat
                            ? selectedChat.chatName
                            : selectedChat.users.find(
                                (u) =>
                                    u._id !== user._id
                            )?.name
                    }

                </h2>

                {
                    selectedChat.isGroupChat && (

                        <p className="group-members">

                            {
                                selectedChat.users
                                    .map((u) => u.name)
                                    .join(", ")
                            }

                        </p>

                    )
                }

            </div>

            <div className="messages">

                {
                    messages.map((msg) => (

                        <MessageBubble
                            key={msg._id}
                            own={
                                msg.sender._id === user._id
                            }
                            text={msg.content}
                            senderName={msg.sender.name}
                            isGroupChat={
                                selectedChat.isGroupChat
                            }
                        />

                    ))
                }
                <div ref={messagesEndRef}></div>
            </div>

            <div className="message-input">

                <input
                    type="text"
                    onKeyDown={(e) => {

                        if (e.key === "Enter") {
                            sendMessage();
                        }

                    }}
                    placeholder="Type message..."
                    value={content}
                    onChange={(e) =>
                        setContent(e.target.value)
                    }
                />

                <button onClick={sendMessage}>
                    Send
                </button>

            </div>

        </div>
    );
};

export default ChatBox;
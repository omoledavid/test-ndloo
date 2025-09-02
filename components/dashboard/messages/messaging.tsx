"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Phone,
  MoreVertical,
  Send,
  Paperclip,
  Mic,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";

// Types
interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

interface Message {
  id: number;
  content: string;
  sender: "user" | "other";
  time: string;
  type: "text" | "image" | "video" | "file";
}

function MessagingComponent ()  {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  const [newMessage, setNewMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [authToken, setAuthToken] = useState<string>("");
  const {token} = useAuthStore();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Mock data
  const mockConversations: Conversation[] = [
    {
      id: 1,
      name: "Bukki store",
      avatar: "👨‍💼",
      lastMessage: "Edi made a 30,000 offer for Tecno 17",
      time: "12:05",
      unread: 0,
      online: true,
    },
    {
      id: 2,
      name: "Oliver",
      avatar: "👤",
      lastMessage: "Hello good: That's my new venter galex egeleg...",
      time: "12:05",
      unread: 2,
      online: true,
    },
  ];

  const mockMessages: Message[] = [
    {
      id: 1,
      content: "Edi made a 30,000 offer for Tecno 17",
      sender: "other",
      time: "12:05",
      type: "text",
    },
    {
      id: 2,
      content: "Hello, Bill Aniskari I need four cups",
      sender: "user",
      time: "12:05",
      type: "text",
    },
  ];

  useEffect(() => {
    // Initialize with mock data
    setConversations(mockConversations);
    if (mockConversations.length > 0) {
      setSelectedConversation(mockConversations[0]);
      setMessages(mockMessages);
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // API Functions
  const fetchConversations = async () => {
    if (!token) {
      console.warn("No auth token");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        "https://dev-api.ndloo.com/api/v1/user/messages/conversations",
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        const data: Conversation[] = await response.json();

        console.log("conversation", data);
        
        setConversations(data);
      }
    } catch (error) {
      console.error("Error fetching conversations:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (conversationId: number) => {
    if (!token) {
      console.warn("No auth token provided");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(
        `https://dev-api.ndloo.com/api/v1/user/messages/conversations/${conversationId}/messages`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        const data: Message[] = await response.json();

        console.log("message", data);
        
        setMessages(data);
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation || !token) return;

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("recipient_id", selectedConversation.id.toString());
      formData.append("content", newMessage);

      const response = await fetch(
        "https://dev-api.ndloo.com/api/v1/user/messages/text",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (response.ok) {
        // Add message to local state immediately
        const newMsg: Message = {
          id: Date.now(),
          content: newMessage,
          sender: "user",
          time: new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          type: "text",
        };
        setMessages((prev) => [...prev, newMsg]);
        setNewMessage("");
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (
    e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const selectConversation = (conversation: Conversation) => {
    setSelectedConversation(conversation);
    fetchMessages(conversation.id);
  };

  return (
    <div className="flex w-full bg-gray-100">
      {/* Sidebar */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold">Chats</h1>
            <Search className="w-5 h-5 text-gray-500" />
          </div>

          {/* Auth Token Input */}
          <div className="mb-4">
            {/* <input
              type="password"
              placeholder="Enter Auth Token"
              value={authToken}
              onChange={(e) => setAuthToken(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm"
            /> */}
            <button
              onClick={fetchConversations}
              disabled={!token || loading}
              className="w-full mt-2 p-2 bg-blue-500 text-white rounded-lg text-sm cursor-pointer hover:bg-blue-600 disabled:opacity-50">
              {loading ? "Loading..." : "Fetch Conversations"}
            </button>
          </div>

          {/* Online Users */}
          <div className="mb-4">
            <h3 className="text-sm font-medium text-gray-500 mb-2">
              Online matches ●
            </h3>
            <div className="flex space-x-3">
              {conversations
                .filter((c) => c.online)
                .slice(0, 3)
                .map((user) => (
                  <div key={user.id} className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-lg relative">
                      {user.avatar}
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    </div>
                    <span className="text-xs mt-1 text-gray-600">
                      {user.name}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-2">
            <h3 className="text-sm font-medium text-gray-500 mb-2 px-2">
              Instant request
            </h3>
            {conversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => selectConversation(conversation)}
                className={`flex items-center p-3 hover:bg-gray-50 cursor-pointer rounded-lg ${
                  selectedConversation?.id === conversation.id
                    ? "bg-blue-50"
                    : ""
                }`}>
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gray-300 flex items-center justify-center text-lg">
                    {conversation.avatar}
                  </div>
                  {conversation.online && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="ml-3 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900 truncate">
                      {conversation.name}
                    </h4>
                    <span className="text-xs text-gray-500">
                      {conversation.time}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">
                    {conversation.lastMessage}
                  </p>
                </div>
                {conversation.unread > 0 && (
                  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white">
                      {conversation.unread}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 bg-white flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-lg">
                  {selectedConversation.avatar}
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-900">
                    {selectedConversation.name}
                  </h3>
                  {selectedConversation.online && (
                    <span className="text-xs text-green-500">Online</span>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" />
                <MoreVertical className="w-5 h-5 text-gray-500 cursor-pointer hover:text-gray-700" />
              </div>
            </div>

            {/* Messages Area */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4"
              style={{
                background: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
              }}>
              <div className="text-center">
                <span className="bg-white bg-opacity-90 px-3 py-1 rounded-full text-sm text-gray-700">
                  Today
                </span>
              </div>

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}>
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      message.sender === "user"
                        ? "bg-orange-500 text-white"
                        : "bg-white text-gray-800"
                    }`}>
                    <p className="text-sm">{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.sender === "user"
                          ? "text-orange-200"
                          : "text-gray-500"
                      }`}>
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <button className="p-2 text-gray-500 hover:text-gray-700">
                  <Paperclip className="w-5 h-5" />
                </button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    disabled={loading}
                    className="w-full p-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
                  />
                </div>
                <button className="p-2 text-gray-500 hover:text-gray-700">
                  <Mic className="w-5 h-5" />
                </button>
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim() || loading}
                  className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 disabled:opacity-50">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">💬</span>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Select a conversation
              </h3>
              <p className="text-gray-500">
                Choose a conversation from the sidebar to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessagingComponent;

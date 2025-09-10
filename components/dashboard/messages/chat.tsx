"use client";
import React, { useEffect, useState, useRef } from "react";
import Pusher from "pusher-js";
import axios from "axios";
import chatAreaBg from "@/public/images/chatAreaBg.svg";
import call from "@/public/icons/call.svg";
import dots from "@/public/icons/3dots.svg";
import { useAuthStore } from "@/store/useAuthStore";
import Image from "next/image";
import MessageInput from "./messageInput";
import { Message } from "@/types/message";
import { pusherClient } from "@/utils/pusherClient";

interface ApiMessage {
  id: number;
  attribute: {
    sender_id: number;
    content: string;
    created_at: string;
  };
}

interface ApiResponse {
  status: string;
  message: string;
  data: {
    data: {
      messages: ApiMessage[];
      pagination: {
        current_page: number;
        total_pages: number;
        total_count: number;
        has_more: boolean;
      };
    };
  };
}
interface Props {
  token: string;
  conversationId?: number;
  recipientId: number;
  recipientName: string;
  recipientAvatar?: string | null;
}

function ChatArea({
  token,
  conversationId,
  recipientId,
  recipientName,
  recipientAvatar,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { user } = useAuthStore();
  const userId = user?.id;

  // Auto-scroll when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (!conversationId) return;

    const channel = pusherClient.subscribe("chat-channel");

    channel.bind("new-message", (msg: Message & { recipientId: number }) => {
      // Ignore if it's my own message (already optimistically added)
      if (msg.sender_id === Number(userId)) return;

      // Only add if it belongs to this conversation
      if (msg.recipientId === recipientId || msg.sender_id === Number(userId)) {
        setMessages((prev) =>
          [...prev, msg].sort(
            (a, b) =>
              new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime()
          )
        );
      }
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();
    };
  }, [conversationId, recipientId, userId]);

  // Fetch messages on mount and when conversationId changes
  useEffect(() => {
    const fetchMessages = async () => {
      // if (!conversationId || !token) return;

      console.log("God flow");

      try {
        setLoading(true);
        setError(null);

        const response = await axios.get<ApiResponse>(
          `https://dev-api.ndloo.com/api/v1/user/messages/conversations/${conversationId}/messages`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        console.log("response", response);

        const apiMessages = response.data?.data?.data.messages ?? [];

        console.log("api messages", apiMessages);

        const mappedMessages: Message[] = apiMessages
          .map((m: ApiMessage) => ({
            id: m.id,
            sender_id: m.attribute.sender_id,
            content: m.attribute.content,
            created_at: m.attribute.created_at,
          }))
          .sort(
            (a, b) =>
              new Date(a.created_at).getTime() -
              new Date(b.created_at).getTime()
          );

        setMessages(mappedMessages);
      } catch (err) {
        console.error("❌ Fetch error:", err);
        setError("Failed to load messages");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [conversationId, token]);

  // Optimistic update when a message is sent
  const handleMessageSent = (newMsg: Message) => {
    setMessages((prev) =>
      [...prev, newMsg].sort(
        (a, b) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      )
    );
  };

  const formatTime = (dateString: string): string => {
    try {
      return new Date(dateString).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };

  const isMyMessage = (senderId: number): boolean =>
    senderId === Number(userId);

  return (
    <div
      className={`flex flex-col ${
        conversationId ? "h-screen" : "h-full"
      } bg-gray-50`}>
      {/* Header */}
      <div className=" hidden  md:flex items-center justify-between px-4 py-3 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Image
              src={recipientAvatar || "/images/profile.svg"}
              alt={recipientName}
              width={40}
              height={40}
              className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
            />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{recipientName}</h3>
            <p className="text-xs text-gray-500">Online</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Image src={call} alt="call" className="w-6 h-6 cursor-pointer" />
          <Image
            src={dots}
            alt="more options"
            className="w-6 h-6 cursor-pointer"
          />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 bg-red-600 overflow-y-auto relative">
        <Image
          src={chatAreaBg}
          alt="chat background"
          className="absolute inset-0 w-full h-full object-cover"
          priority
        />
        <div className="relative z-10 p-4 space-y-3">
          {loading && <p className="text-center">Loading...</p>}
          {error && <p className="text-center text-red-500">{error}</p>}
          {!loading && messages.length === 0 && (
            <p className="text-center text-gray-500">No messages yet</p>
          )}

          {messages.map((message, index) => {
            const isMyMsg = isMyMessage(message.sender_id);
            const showTime =
              index === messages.length - 1 ||
              messages[index + 1]?.sender_id !== message.sender_id;

            return (
              <div
                key={message.id}
                className={`flex ${
                  isMyMsg ? "justify-end" : "justify-start"
                } mb-1`}>
                <div
                  className={`max-w-[80%] sm:max-w-[60%] px-4 py-2 rounded-2xl shadow-sm ${
                    isMyMsg
                      ? "bg-[#CC5200] text-white"
                      : "bg-white text-gray-800 border border-gray-100"
                  }`}>
                  <div className="text-sm break-words">{message.content}</div>
                  {showTime && (
                    <div
                      className={`text-xs mt-1 ${
                        isMyMsg ? "text-blue-100" : "text-gray-500"
                      }`}>
                      {formatTime(message.created_at)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 bg-white">
        <MessageInput
          recipientId={recipientId}
          token={token}
          onMessageSent={handleMessageSent}
        />
      </div>
    </div>
  );
}

export default ChatArea;

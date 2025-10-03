"use client";
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import Image from "next/image";
import chatAreaBg from "@/public/images/chatAreaBg.svg";
import call from "@/public/icons/call.svg";
import dots from "@/public/icons/3dots.svg";
import arrowBack from "@/public/icons/arrow-left.svg";
import { useAuthStore } from "@/store/useAuthStore";
import MessageInput from "./messageInput";
import { useReverbStore } from "@/store/useReverbStore";
// import { Message } from "@/types/message";
import { reverbClient } from "@/utils/reverbClient";
export interface Gift {
  id: number;
  name: string;
  image_url: string;
  animation_url: string;
  description: string;
  price: string;
  formatted_price: string;
  category: string;
  is_active: boolean;
  popularity_score: number;
  slug: string;
}

export interface Sender {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  profile_image: string;
  age?: number;
  sex?: string;
}

export interface ApiMessage {
  id: number;
  attribute: {
    sender_id: number;
    content: string | null;
    created_at: string;
    has_gift: boolean;
    gift_cost?: string | null;
    gift_id?: number | null;
  };
  relationships: {
    gift?: {
      attribute: Gift;
    } | null;
    sender: {
      attribute: Sender;
    };
  };
}
export interface MessageReverb {
  message_id: number;
  conversation_id: number;
  sender_id: number;
  type: "text" | "media" | "gift";
  content: string;
  status: "sent" | "delivered" | "read"; // extend as needed
  created_at: string; // ISO date string
  sender: {
    id: number;
    firstname: string;
    lastname: string;
    profile_image: string;
  };
}

export interface MessageStatusUpdateReverb {
  message_id: number;
  conversation_id: number;
  status: "delivered" | "read" | "failed";
  updated_at: string; // ISO date string
}

export interface ApiResponse {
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

// Message type used in state
export interface Messagelocal {
  id: number;
  sender_id: number;
  content: string | null;
  created_at: string;
  has_gift: boolean;
  gift?: Gift;
}

interface Props {
  token: string;
  conversationId?: number;
  recipientId: number;
  recipientName: string;
  recipientAvatar?: string | null;
  recipientActive?: boolean;
  onBack?: () => void;
}

function ChatArea({
  token,
  conversationId,
  recipientId,
  recipientName,
  recipientAvatar,
  recipientActive,
  onBack,
}: Props) {
  const [messages, setMessages] = useState<Messagelocal[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { user } = useAuthStore();
  const userId = user?.id;
  const { pusher } = useReverbStore();

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Pusher subscription
  // Pusher subscription (Reverb)
  useEffect(() => {
    if (!conversationId || !pusher) return;

    console.log(`conv id:${conversationId} pusher: ${pusher}`);

    const channelName = `private-conversation.${conversationId}`;
    const channel = pusher.subscribe(channelName);

    console.log(" Subscribed to:", channelName);

    // Listen for status updates
    channel.bind(
      "message.status.updated",
      (data: MessageStatusUpdateReverb) => {
        console.log("Message status updated:", data);
        // Update message status in UI
      }
    );
    // Debug everything on this channel
    channel.bind_global((event: string, data: unknown) => {
      console.log(`[Reverb] Event "${event}" on ${channelName}:`, data);
    });

    // Handle message.sent event
    channel.bind("message.sent", (msg: ApiMessage) => {
      console.log(" New message via Reverb:", msg);

      // Prevent duplicates if message already exists
      setMessages((prev) => {
        if (prev.some((m) => m.id === msg.id)) return prev;

        const newMsg: Messagelocal = {
          id: msg.id,
          sender_id: msg.attribute.sender_id,
          content: msg.attribute.content,
          created_at: msg.attribute.created_at,
          has_gift: msg.attribute.has_gift,
          gift:
            msg.attribute.has_gift && msg.relationships.gift
              ? { ...msg.relationships.gift.attribute }
              : undefined,
        };

        return [...prev, newMsg].sort(
          (a, b) =>
            new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );
      });
    });

    return () => {
      console.log(" Unsubscribing from:", channelName);
      channel.unbind_all();
      pusher.unsubscribe(channelName);
    };
  }, [conversationId, pusher]);

  // Fetch messages
  useEffect(() => {
    const fetchMessages = async () => {
      if (!conversationId) return;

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

        // console.log("✅ Fetch messages response:", response.data);

        const apiMessages = response.data?.data?.data.messages ?? [];

        const mappedMessages: Messagelocal[] = apiMessages
          .map((m: ApiMessage) => ({
            id: m.id,
            sender_id: m.attribute.sender_id,
            content: m.attribute.content,
            created_at: m.attribute.created_at,
            has_gift: m.attribute.has_gift,
            gift:
              m.attribute.has_gift && m.relationships.gift
                ? {
                    ...m.relationships.gift.attribute,
                  }
                : undefined,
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

  // Optimistic update
  const handleMessageSent = (newMsg: Messagelocal) => {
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
      className={`flex flex-col bg-gray-50 h-full w-full ${
        onBack ? "fixed inset-0 z-[9999]" : ""
      }`}>
      {/* Header (mobile + desktop) */}
      <div className="flex items-center p-3 border-b bg-white">
        {/* Mobile back */}
        {onBack && (
          <button
            onClick={onBack}
            className="p-2 mr-2 rounded-full hover:bg-gray-100 md:hidden">
            <Image src={arrowBack} alt="back" />
          </button>
        )}

        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Image
                src={recipientAvatar || "/images/profile.svg"}
                alt={recipientName}
                width={40}
                height={40}
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
              />
              {recipientActive && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">{recipientName}</h3>
              {recipientActive && (
                <p className="text-xs text-gray-500">Online</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Image src={call} alt="call" className="w-6 h-6 cursor-pointer" />
            <Image src={dots} alt="more" className="w-6 h-6 cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto bg-red-600 relative"
        style={{
          backgroundImage: `url(${chatAreaBg.src})`,
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
        }}>
        {/* <div className="absolute inset-0 min-h-full w-full">
          <Image
            src={chatAreaBg}
            alt="chat background"
            fill
            className="object-cover"
            priority
          />
        </div> */}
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
                  {message.has_gift && message.gift ? (
                    <div className="flex  items-center">
                      <Image
                        src={message.gift.image_url}
                        alt={message.gift.name}
                        width={30}
                        height={30}
                        className="rounded-lg"
                      />
                      <p className="mt-2 text-center font-medium">
                        {message.gift.name}
                      </p>
                    </div>
                  ) : (
                    <div className="text-sm break-words">{message.content}</div>
                  )}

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
      <div className=" bg-red-600 z-10">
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

// ChatArea.tsx
"use client";
import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import chatAreaBg from "@/public/images/chatAreaBg.svg";
import call from "@/public/icons/call.svg";
import dots from "@/public/icons/3dots.svg";
import sendIcon from "@/public/icons/send.svg";
import { useAuthStore } from "@/store/useAuthStore";
import Image from "next/image";
import MessageInput from "./messageInput";
interface Message {
  id: number;
  sender_id: number;
  content: string;
  created_at: string;
}

interface Props {
  token: string;
  conversationId: number;
  recipientId: number;
  recipientName: string;
  recipientAvatar?: string;
}

function ChatArea({
  token,
  conversationId,
  recipientId,
  recipientName,
  recipientAvatar,
}: Props) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { user } = useAuthStore();

  const userId = user?.id;

  useEffect(() => {
    axios
      .get(
        `https://dev-api.ndloo.com/api/v1/user/messages/conversations/${conversationId}/messages`,
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then((res) => setMessages(Array.isArray(res) ? res : []))
      .catch((err) => console.error(err));
  }, [conversationId, token]);

  const sendMessage = async () => {
    if (!newMessage.trim()) return;
    try {
      const res = await axios.post(
        "https://dev-api.ndloo.com/api/v1/user/messages/text",
        {
          recipient_id: recipientId,
          content: newMessage,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("res", res);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          sender_id: recipientId, // adjust for current user
          content: newMessage,
          created_at: new Date().toISOString(),
        },
      ]);
      setNewMessage("");
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
      console.error(error);
    }
  };

  console.log("messages log", messages);

  return (
    <div className="flex flex-col max-h-[85vh] h-full relative  text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-white text-black shadow">
        <div className="flex items-center gap-2">
          <Image
            src={recipientAvatar || "/images/profile.svg"}
            alt={recipientName}
            width={50}
            height={50}
            className="w-8 h-8 rounded-full"
          />
          <span className="font-medium">{recipientName}</span>
        </div>

        <div className="flex gap-6">
          <Image src={call} alt="call" className="cursor-pointer" />
          <Image src={dots} alt="more" className="cursor-pointer" />
        </div>
      </div>
      {/* Messages */}
      <div className="flex-1 relative bg-[#FF0000] overflow-y-auto space-y-2">
        <Image
          src={chatAreaBg}
          alt="chat background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {messages.map((m) => (
          <div
            key={m.id}
            className={`p-2 rounded-lg max-w-xs ${
              m.sender_id === recipientId
                ? "bg-white text-black self-start"
                : "bg-yellow-500 text-white self-end"
            }`}>
            {m.content}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      {/* <div className="p-3 flex items-center gap-2 bg-white">
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Send Message..."
          className=" border-gray-300 rounded-full outline-gray-300 flex-1 px-3 py-2 text-black"
        />
        <button
          onClick={sendMessage}
          className="bg-red-500 text-white rounded-full">
          <Image src={sendIcon} alt="send icon" />
        </button>
      </div> */}

      <MessageInput
        recipientId={recipientId}
        token={token}
        onMessageSent={(msg) => setMessages((prev) => [...prev, msg])}
      />
    </div>
  );
}

export default ChatArea;

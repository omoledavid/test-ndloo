"use client";
import { useState } from "react";
import Image from "next/image";
import axios, { AxiosError } from "axios";
import sendIcon from "@/public/icons/send.svg";
import { useAuthStore } from "@/store/useAuthStore";
import { Message } from "@/types/message";

interface Props {
  recipientId: number;
  token: string;
  onMessageSent: (msg: Message) => void;
}

export default function MessageInput({
  recipientId,
  token,
  onMessageSent,
}: Props) {
  const [newMessage, setNewMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuthStore();
  const userId = Number(user?.id);

  const sendMessage = async () => {
    if (!newMessage.trim() || loading) return;

    setLoading(true);

    const msg: Message = {
      id: Date.now(), // temporary id for optimistic UI
      sender_id: userId,
      content: newMessage,
      created_at: new Date().toISOString(),
    };

    // Optimistic update
    onMessageSent(msg);
    setNewMessage("");

    try {
      const formData = new FormData();
      formData.append("recipient_id", recipientId.toString());
      formData.append("content", msg.content);

      const response = await axios.post(
        "https://dev-api.ndloo.com/api/v1/user/messages/text",
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("message sent", response.data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{ message?: string }>;
        console.error(
          "Send failed:",
          axiosError.response?.data?.message || axiosError.message
        );
      } else {
        console.error("Unexpected error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="p-3 flex items-center gap-2 bg-white border-t border-gray-200">
      <input
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={loading}
        placeholder="Type a message..."
        className="border border-gray-300 rounded-2xl flex-1 px-4 py-2 text-sm text-gray-900 focus:ring-2 focus:ring-red-600 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
      />

      <button
        onClick={sendMessage}
        disabled={loading}
        className="bg-red-500 hover:bg-red-600 cursor-pointer rounded-full text-white flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-10 h-10">
        {loading ? (
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
        ) : (
          <Image src={sendIcon} alt="send icon" width={35} height={35} />
        )}
      </button>
    </div>
  );
}

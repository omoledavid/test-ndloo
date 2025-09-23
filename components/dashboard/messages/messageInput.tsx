"use client";
import { useState } from "react";
import Image from "next/image";
import axios, { AxiosError } from "axios";
import sendIcon from "@/public/icons/send.svg";
import giftIcon from "@/public/icons/gift.svg";
import { useAuthStore } from "@/store/useAuthStore";
import { Message } from "@/types/message";
import GiftModal from "../matches/giftModal";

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
  const [showGiftModal, setShowGiftModal] = useState(false);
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
      const response = await axios.post("/api/messages/send", {
        recipientId,
        content: msg.content,
        token,
      });

      console.log("Message saved + broadcasted:", response.data);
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
    <>
      <div className="p-3 flex items-center gap-2 bg-red-600">
        {/* Input */}
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder="Type a message..."
          className="border border-gray-300 rounded-2xl flex-1 px-4 py-2 text-sm text-white focus:ring-2 focus:ring-red-600 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
        />

        {/* Gift button */}
        <button
          onClick={() => setShowGiftModal(true)}
          className="b cursor-pointer rounded-full bg-transparent flex items-center justify-center w-10 h-10">
          <Image src={giftIcon} alt="gift" width={24} height={24} />
        </button>

        {/* Send button */}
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

      {/* Gift modal */}
      {showGiftModal && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]"
          onClick={() => setShowGiftModal(false)}>
          <div
            className="bg-transparent rounded-xl max-w-md w-full p-4"
            onClick={(e) => e.stopPropagation()}>
            <GiftModal
              onClose={() => setShowGiftModal(false)}
              otherUserId={recipientId}
            />
          </div>
        </div>
      )}
    </>
  );
}

"use client";
import { useState } from "react";
import Image from "next/image";
import axios, { AxiosError } from "axios";
import sendIcon from "@/public/icons/send.svg";
import { useAuthStore } from "@/store/useAuthStore";

interface Props {
  recipientId: number;
  token: string;
  onMessageSent: (msg: {
    id: number;
    sender_id: number;
    content: string;
    created_at: string;
  }) => void;
}

export default function MessageInput({
  recipientId,
  token,
  onMessageSent,
}: Props) {
  const [newMessage, setNewMessage] = useState("");
  const { user } = useAuthStore();
  const userId = user?.id;
  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    try {
      const formData = new FormData();
      formData.append("recipient_id", recipientId.toString());
      formData.append("content", newMessage);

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

      console.log("message sent", response);

      const msg = {
        id: Date.now(), // temporary until backend returns real id
        sender_id: userId, // you may want user.id here instead
        content: newMessage,
        created_at: new Date().toISOString(),
      };

      //   onMessageSent(msg); // update ChatArea’s state
      setNewMessage("");
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{ message?: string }>;
        console.error(
          "❌ Send failed:",
          axiosError.response?.data?.message || axiosError.message
        );
      } else {
        console.error("❌ Unexpected error:", error);
      }
    }
  };

  console.log("MessageInput recipientId:", recipientId);

  return (
    <div className="p-3 flex items-center gap-2 bg-white">
      <input
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        placeholder="Send Message..."
        className="border-gray-300 rounded-full outline-gray-300 flex-1 px-3 py-2 text-black"
      />
      <button
        onClick={sendMessage}
        className="bg-red-500 p-2 text-white rounded-full flex items-center justify-center">
        <Image src={sendIcon} alt="send icon" />
      </button>
    </div>
  );
}

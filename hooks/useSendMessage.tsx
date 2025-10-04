"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";
import { Message } from "@/types/message";
import toast from "react-hot-toast";

interface UseSendMessageReturn {
  sendMessage: (
    recipientId: number,
    content: string,
    token: string
  ) => Promise<Message | null>;
  loading: boolean;
  error: string | null;
}

export function useSendMessage(): UseSendMessageReturn {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async (
    recipientId: number,
    content: string,
    token: string
  ): Promise<Message | null> => {
    if (!content.trim()) return null;

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("recipient_id", recipientId.toString());
      formData.append("content", content);

      // 🧾 Log payload before sending
      console.log("📤 Sending message payload:", {
        recipient_id: recipientId,
        content,
        endpoint: `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/messages/text`,
        tokenPreview: token ? token.slice(0, 10) + "..." : "no token",
      });

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/messages/text`,
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Message sent");

      const data = response.data?.data?.data;
      if (!data) return null;

      const msg: Message = {
        id: data.id,
        sender_id: data.attribute.sender_id,
        content: data.attribute.content,
        created_at: data.attribute.created_at,
      };

      return msg;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(`Failed to send message`);
        const axiosError = err as AxiosError<{ message?: string }>;
        setError(axiosError.response?.data?.message || axiosError.message);

        console.error("❌ Axios Error:", {
          message: axiosError.message,
          response: axiosError.response?.data,
          status: axiosError.response?.status,
        });
      } else {
        console.error("❌ Unexpected Error:", err);
        setError("Unexpected error");
      }
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading, error };
}

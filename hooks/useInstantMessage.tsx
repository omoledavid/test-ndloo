// hooks/useInstantMessage.ts
"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import toast from "react-hot-toast";

interface MessageResponse {
  success: boolean;
  message?: string;
}

export function useInstantMessage() {
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendInstantMessage = async (
    recipientId: number,
    content: string
  ): Promise<MessageResponse> => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/messages/instant-message`,
        { recipient_id: recipientId, content },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const message = res.data?.message || "Message sent successfully";
      toast.success(message);

      return { success: true, message };
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      const message =
        axiosErr.response?.data?.message ||
        axiosErr.message ||
        "Failed to send message";

      setError(message);
      toast.error(message);

      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  return { sendInstantMessage, loading, error };
}

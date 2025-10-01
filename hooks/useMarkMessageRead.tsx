"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import toast from "react-hot-toast";

// ---- Types ----
interface MarkReadResponse {
  status: string;
  message: string;
  data: {
    data: {
      count: number;
    };
  };
}

interface MarkReadError {
  message?: string;
  status?: string;
}

// ---- Hook ----
export function useMarkMessagesRead() {
  const { token } = useAuthStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [count, setCount] = useState<number | null>(null);

  const markAsRead = async (conversationId: number) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      const response = await axios.post<MarkReadResponse>(
        `https://dev-api.ndloo.com/api/v1/user/messages/conversations/${conversationId}/read`,
        {},
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setCount(response.data.data.data.count);
      setSuccess(true);

      toast.success(
        `Marked ${response.data.data.data.count} message(s) as read.`
      );

      return response.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const axiosError = err as AxiosError<MarkReadError>;
        setError(
          axiosError.response?.data?.message ||
            axiosError.message ||
            "An error occurred"
        );
        toast.error("Failed to mark messages as read.");
      } else {
        setError("Unexpected error");
      }
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { markAsRead, loading, error, success, count };
}

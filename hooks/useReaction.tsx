"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import toast from "react-hot-toast";

interface ReactionResponse {
  success: boolean;
  message?: string;
}

export function useReaction() {
  const { token } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reactToUser = async (
    reacted_user_id: number,
    type: "like" | "dislike" | "superlike" | "block"
  ): Promise<ReactionResponse> => {
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("reacted_user_id", reacted_user_id.toString());
      formData.append("type", type);

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/reactions`,
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success(res.data.message || "You liked this user");
      return { success: true };
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      const message =
        axiosErr.response?.data?.message ||
        axiosErr.message ||
        "Something went wrong";
      setError(message);
      return { success: false, message };
    } finally {
      setLoading(false);
    }
  };

  return { reactToUser, loading, error };
}

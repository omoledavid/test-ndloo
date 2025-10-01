"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import toast from "react-hot-toast";

// ---- Types ----
export interface PushNoticeResponse {
  status: string;
  message: string;
  data: {
    push_notice: boolean;
    user: {
      type: string;
      id: number;
      attribute: {
        firstname: string;
        lastname: string;
        email: string;
        age: number;
        dob: string;
        sex: string;
        coins: number;
        app_language: string;
        profile_image: string;
        status: string;
        push_notice: boolean;
        is_admin: boolean;
        is_online: boolean;
        last_seen: string;
        intention: string;
        work_status: string | null;
        love_language: string;
        interests: string;
        education: string;
        religion: string;
        smoking: string;
        social_life_style: string;
        lat: string | null;
        long: string | null;
        call_token: string;
        push_token: string;
        on_boarding_progress: number;
        created_at: string;
        profile_data: Record<string, unknown>;
      };
      relationships: Record<string, unknown>;
    };
  };
}

interface PushNoticeError {
  message?: string;
  status?: string;
}

// ---- Hook ----
export function usePushNotice() {
  const { token, user, setUser } = useAuthStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const pushNotice = async (enabled: boolean) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(false);

      const response = await axios.post<PushNoticeResponse>(
        "https://dev-api.ndloo.com/api/v1/user/push-notice",
        { push_notice: enabled },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // ✅ Sync store with backend
      if (user) {
        setUser({
          ...user,
          attribute: {
            ...user.attribute,
            push_notice: response.data.data.user.attribute.push_notice,
          } as typeof user.attribute,
        });
      }

      setSuccess(true);
      toast.success(
        enabled ? "Push notifications enabled." : "Push notifications disabled."
      );
      return response.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        toast.error("Failed to update push notification settings.");
        const axiosError = err as AxiosError<PushNoticeError>;
        setError(
          axiosError.response?.data?.message ||
            axiosError.message ||
            "An error occurred"
        );
      } else {
        setError("Unexpected error");
      }
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { pushNotice, loading, error, success };
}

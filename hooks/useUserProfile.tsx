"use client";

import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

export interface UserAttribute {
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
  intention: string | null;
  work_status: string | null;
  love_language: string | null;
  interests: string | null;
  education: string | null;
  religion: string | null;
  smoking: string | null;
  social_life_style: string | null;
  lat: string | null;
  long: string | null;
  call_token: string;
  push_token: string | null;
  profile_data: {
    general: unknown;
    personality: unknown;
    lifestyle: unknown;
  };
  on_boarding_progress: number;
  created_at: string;
}

export interface User {
  type: string;
  id: number;
  attribute: UserAttribute;
}

interface UserResponse {
  status: string;
  message: string;
  data: {
    user: User;
  };
}

export function useUserProfile() {
  const { token } = useAuthStore();
  const [user, setUser] = useState<User | null>(null);
  const [walletBalance, setWalletBalance] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUserProfile = async () => {
    if (!token) return;
    setLoading(true);
    setError(null);

    try {
      const res = await axios.get<UserResponse>(
        "https://dev-api.ndloo.com/api/v1/user/profile",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const fetchedUser = res.data.data.user;
      setUser(fetchedUser);
      setWalletBalance(fetchedUser.attribute.coins);
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      setError(
        axiosErr.response?.data?.message ||
          axiosErr.message ||
          "Failed to load user profile"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchUserProfile();
    }
  }, [token]);

  return {
    user,
    walletBalance,
    loading,
    error,
    refetch: fetchUserProfile,
  };
}

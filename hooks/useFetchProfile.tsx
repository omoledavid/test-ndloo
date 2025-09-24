// hooks/useFetchProfile.ts
import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/useAuthStore";
import { useUserStore } from "@/store/useUserStore";

interface ProfileData {
  general?: {
    height?: string;
    preferred_language?: string;
    working_status?: string;
  };
  personality?: {
    love_language?: string;
    interest?: string;
    zodiac_sign?: string;
  };
  lifestyle?: {
    smoking?: string;
    drinking?: string;
    religion?: string;
    social_life_style?: string;
  };
}

interface ApiResponse {
  status: string;
  message: string;
  data: {
    user: {
      type: string;
      id: number;
      attribute: {
        firstname: string;
        lastname: string;
        email: string;
        profile_data: ProfileData;
        [key: string]: unknown;
      };
    };
  };
}

export function useFetchProfile(autoFetch = true) {
  const token = useAuthStore((state) => state.token);
  const { setUser } = useUserStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ApiResponse | null>(null);

  const fetchProfile = async () => {
    if (!token) {
      setError("No authentication token found");
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get<ApiResponse>(
        "https://dev-api.ndloo.com/api/v1/user/profile",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const fetchedUser = res.data.data.user;
      setUser(fetchedUser); // ✅ update global store

      setData(res.data);
      return res.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to fetch profile");
        setError(err.response?.data?.message || "Failed to fetch profile");
      } else {
        setError("Unexpected error");
      }
      return null;
    } finally {
      setLoading(false);
    }
  };

  // auto-fetch profile when hook mounts
  useEffect(() => {
    if (autoFetch) fetchProfile();
  }, [token]);

  const success = data?.status === "success";

  return { fetchProfile, data, loading, error, success };
}

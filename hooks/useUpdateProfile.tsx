import { useState } from "react";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore"; // adjust import path
import toast from "react-hot-toast";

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
  live_style?: {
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
        [key: string]: unknown; // allow extra fields from API
      };
    };
  };
}

export function useUpdateProfile() {
  const token = useAuthStore((state) => state.token);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ApiResponse | null>(null);

  const normalizeProfileData = (profileData: ProfileData): ProfileData => {
    return {
      general: {
        height: profileData.general?.height || "",
        preferred_language: profileData.general?.preferred_language || "",
        working_status: profileData.general?.working_status || "",
      },
      personality: {
        love_language: profileData.personality?.love_language || "",
        interest: profileData.personality?.interest || "",
        zodiac_sign: profileData.personality?.zodiac_sign || "",
      },
      live_style: {
        smoking: profileData.live_style?.smoking || "",
        drinking: profileData.live_style?.drinking || "",
        religion: profileData.live_style?.religion || "",
        social_life_style: profileData.live_style?.social_life_style || "",
      },
    };
  };

  const updateProfile = async (profileData: ProfileData) => {
    if (!token) {
      setError("No authentication token found");
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const normalizedData = normalizeProfileData(profileData);

      const res = await axios.post<ApiResponse>(
        "https://dev-api.ndloo.com/api/v1/user/profile",
        normalizedData,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Submitting profile data:", normalizedData);
      console.log("Update profile response:", res.data);

      toast.success(res.data.message || "Profile updated successfully!");
      setData(res.data);
      return res.data;
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to update profile");
        setError(err.response?.data?.message || "Failed to update profile");
      } else {
        setError("Unexpected error");
      }
      return null;
    } finally {
      setLoading(false);
    }
  };

  const success = data?.status === "success";

  return { updateProfile, data, loading, error, success };
}

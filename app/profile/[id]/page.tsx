"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import Image from "next/image";
import { useAuthStore } from "@/store/useAuthStore";
import { useReaction } from "@/hooks/useReaction";
import GiftModal from "@/components/dashboard/matches/giftModal";
import { MatchImage } from "@/types/Matches";
import { getImagePath } from "@/utils/image";
import { MatchProfileDetails } from "@/components/profile/MatchProfileDetails";

export interface UserDetails {
  id?: number;
  type?: string;
  distance?: number | null;
  has_liked_me?: boolean;
  relationships?: {
    images?: MatchImage[];
  };
  attribute?: {
    age?: number;
    firstname?: string;
    lastname?: string;
    profile_image?: string;
    profile_data?: {
      general?: {
        height?: string;
        preferred_language?: string;
        working_status?: string;
      };
      lifestyle?: { drinking?: string; smoking?: string; religion?: string };
      personality?: {
        interest?: string;
        love_language?: string;
        zodiac_sign?: string;
      };
    };
    intention?: string;
  };
}

interface ApiResponse {
  data: {
    user: UserDetails;
  };
}

export default function ProfilePage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuthStore();
  const numericId = Array.isArray(id) ? Number(id[0]) : Number(id);
  const isValidId = !isNaN(numericId);

  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || !token) return;

    const fetchUserDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await axios.get<ApiResponse>(
          `https://dev-api.ndloo.com/api/v1/general/user/${id}`,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("fetch user", res.data.data.user);
        setUser(res.data.data.user);
      } catch (err) {
        const axiosError = err as AxiosError<{ message?: string }>;
        setError(
          axiosError.response?.data?.message ||
            axiosError.message ||
            "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id, token]);

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <button
          onClick={() => router.push("/dashboard/circles")}
          className="mb-6 px-4 py-2 bg-gray-200 cursor-pointer text-gray-800 rounded-md hover:bg-gray-300 transition">
          ← Back to Circles
        </button>

        {/* Content */}
        {loading && <p className="text-center text-gray-500">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        {user && isValidId && (
          <MatchProfileDetails userid={numericId} user={user} />
        )}
      </div>
    </div>
  );
}

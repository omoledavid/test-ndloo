"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import MatchProfileDetails, {
  UserDetails,
} from "@/components/dashboard/matches/details";

interface ApiResponse {
  data: {
    user: {
      id?: number;
      type?: string;
      relationships?: {
        images: [
          {
            attribute?: string;
          }
        ];
      };
      attribute: UserDetails;
    };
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

        console.log("fetch user", res.data.data.user.id);

        setUser(res.data.data.user.attribute);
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
    <div className="p-4 md:p-8 bg-white h-screen">
      {/* Back button */}
      <button
        onClick={() => router.push("/dashboard/circles")}
        className="mb-4 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition">
        ← Back to Circles
      </button>

      {/* Content */}
      {loading && <p className="text-center text-gray-500">Loading...</p>}
      {error && <p className="text-center text-red-500">{error}</p>}
      {user && isValidId && (
        <MatchProfileDetails userid={numericId} user={user} />
      )}
    </div>
  );
}

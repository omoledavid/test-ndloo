// hooks/useMatches.ts
import { useState, useCallback } from "react";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/useAuthStore";
import { MatchesResponse, MatchUser } from "@/types/Matches";

export const useMatches = () => {
  const token = useAuthStore((state) => state.token);
  const [matches, setMatches] = useState<MatchUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMatches = useCallback(async () => {
    if (!token) {
      setError("User not authenticated");
      toast.error("Please login first.");
      return [];
    }

    setLoading(true);
    setError(null);

    try {
      const res = await axios.post<MatchesResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/matches`,
        {},
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMatches(res.data.data.matches);
      toast.success(res.data.message || "Matches fetched successfully!");
      return res.data.data.matches;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      const message = err.response?.data?.message || "Failed to fetch matches";
      setError(message);
      toast.error(message);
      return [];
    } finally {
      setLoading(false);
    }
  }, [token]);

  return { matches, loading, error, fetchMatches };
};

import { useState } from "react";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/useAuthStore";
import { MatchesResponse, MatchUser } from "@/types/match";

export const useMatches = () => {
  const token = useAuthStore((state) => state.token);
  const [matches, setMatches] = useState<MatchUser[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchMatches = async () => {
    setLoading(true);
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
      toast.error(err.response?.data?.message || "Failed to fetch matches");
    } finally {
      setLoading(false);
    }
  };

  return { matches, loading, fetchMatches };
};

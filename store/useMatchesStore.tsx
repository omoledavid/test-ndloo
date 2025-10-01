// useMatchesStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "./useAuthStore";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dev-api.ndloo.com/api";

interface MatchAttribute {
  firstname: string;
  lastname: string;
  email: string;
  dob: string;
  sex: string;
  coins: number;
  app_language: string;
  profile_image: string | null;
  status: string;
  push_notice: boolean;
  is_admin: boolean;
  is_online: boolean;
  last_seen: string;
  intention: string;
  work_status: string;
  love_language: string;
  interests: string;
  education: string;
  religion: string;
  smoking: string;
  social_life_style: string;
  created_at: string;
}

interface Match {
  type: string;
  id: number;
  attribute: MatchAttribute;
  relationships: {
    images: string[];
  };
}
interface MatchesResponse {
  status: string;
  message: string;
  data: {
    matches: Match[];
  };
}

interface MatchesState {
  matches: Match[];
  loading: boolean;
  error: string | null;

  fetchMatches: () => Promise<Match[] | null>;
  clearMatches: () => void;
}

export const useMatchesStore = create<MatchesState>()(
  persist(
    (set) => ({
      matches: [],
      loading: false,
      error: null,

      fetchMatches: async () => {
        const token = useAuthStore.getState().token;

        if (!token) {
          set({ error: "No auth token found. Please login.", loading: false });
          return null;
        }

        set({ loading: true, error: null });
        try {
          const res = await axios.post<MatchesResponse>(
            `${BASE_URL}/v1/user/matches`,
            {},
            {
              headers: {
                Accept: "application/json",
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const matches = res.data.data.matches;
          set({ matches, loading: false });
          return matches;
        } catch (err: unknown) {
          console.error("Fetch matches failed:", err);

          if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError<{ message?: string }>;
            set({
              error:
                axiosError.response?.data?.message ||
                "Failed to fetch matches. Try again.",
              loading: false,
            });
          } else {
            set({
              error: "An unexpected error occurred.",
              loading: false,
            });
          }
          return null;
        }
      },

      clearMatches: () => set({ matches: [], error: null }),
    }),
    {
      name: "matches-storage", // persists matches in localStorage
      partialize: (state) => ({ matches: state.matches }),
    }
  )
);

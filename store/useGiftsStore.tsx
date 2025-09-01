// useGiftsStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "./useAuthStore";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dev-api.ndloo.com/api";
interface APIErrorResponse {
  message?: string;
  errors?: Record<string, string[]>;
}

interface GiftAttribute {
  name: string;
  slug: string;
  description: string;
  image_url: string;
  animation_url: string;
  category: string;
  formatted_price: string;
  price: string;
  is_active: boolean;
  popularity_score: number;
  created_at: string;
  updated_at: string;
}

interface Gift {
  type: string;
  id: number;
  attribute: GiftAttribute;
}

interface GiftsResponse {
  status: string;
  message: string;
  data: {
    gifts: Gift[];
  };
}

interface GiftsStore {
  gifts: Gift[];
  loading: boolean;
  error: string | null;
  fetchGifts: () => Promise<boolean>;
}

export const useGiftsStore = create<GiftsStore>()(
  persist(
    (set) => ({
      gifts: [],
      loading: false,
      error: null,

      fetchGifts: async () => {
        set({ loading: true, error: null });

        try {
          const token = useAuthStore.getState().token; // ✅ get token from auth store
          if (!token) {
            throw new Error("No authentication token found");
          }

          const response = await axios.get<GiftsResponse>(
            `${BASE_URL}/v1/gifts`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
              },
            }
          );

          set({ gifts: response.data.data.gifts, loading: false });
          return true;
        } catch (error) {
          let errorMessage = "Failed to fetch gifts";

          if (axios.isAxiosError<APIErrorResponse>(error)) {
            const axiosError = error as AxiosError<APIErrorResponse>;
            errorMessage =
              axiosError.response?.data?.message ||
              axiosError.message ||
              errorMessage;
          } else if (error instanceof Error) {
            errorMessage = error.message;
          }

          set({ error: errorMessage, loading: false });
          return false;
        }
      },
    }),
    { name: "gifts-storage" }
  )
);

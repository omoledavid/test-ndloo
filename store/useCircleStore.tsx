// store/useCircleStore.ts
import { create } from "zustand";
import axios from "axios";
import { AxiosError } from "axios";
import { useAuthStore } from "./useAuthStore";

interface CircleData {
  likes_received: any[];
  who_i_like: any[];
  matched: any[];
  blocked: any[];
  blocked_by: any[];
}

interface CircleState {
  circle: CircleData | null;
  loading: boolean;
  error: string | null;
  fetchCircle: (reactedUserId?: string, type?: string) => Promise<void>;
}

export const useCircleStore = create<CircleState>((set) => ({
  circle: null,
  loading: false,
  error: null,

  fetchCircle: async () => {
    set({ loading: true, error: null });
    const { token } = useAuthStore.getState();

    console.log("Fetching circle with token:", token);
    

    try {
      const res = await axios.get(
        "https://dev-api.ndloo.com/api/v1/user/my-circle",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
         
        }
      );

      console.log("Fetch Circle Response:", res.data);

      if (res.data?.status === "success") {
        set({ circle: res.data.data.my_circle, loading: false });
      } else {
        set({
          error: res.data?.message || "Failed to fetch circle",
          loading: false,
        });
      }
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;

      console.log("Fetch Circle Error:", err);

      set({
        error: err.response?.data?.message || err.message || "Unknown error",
        loading: false,
      });
    }
  },
}));

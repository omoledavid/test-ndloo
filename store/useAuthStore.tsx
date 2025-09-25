// useAuthStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios, { AxiosError } from "axios";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dev-api.ndloo.com/api";

interface User {
  id?: string;
  email: string;
  firstname?: string;
  lastname?: string;
  password: string;
  password_confirmation: string;
  user?: string;
  phone?: string;
  relationships?: {
    images?: {
      type?: string;
      id?: number;
      attributes?: {
        path?: string;
        is_main?: number;
        name?: string;
        order?: number;
        created_at?: string;
        updated_at?: string;
      };
    }[];
  };
  attribute?: {
    profile_image?: string;
    age?: number;
    coins?: number;
    app_language?: string;
    created_at?: string;
    dob?: string;
    education?: string;
    email?: string;
    firstname?: string;
    intention?: string;
    interests?: string[];
    is_admin?: boolean;
    is_online?: boolean;
    last_seen?: string;
    lastname?: string;
    lat?: number;
    long?: number;
    love_language?: string;
    on_boarding_progress: string;
    push_notice?: boolean;
    religion?: string;
    sex?: string;
    smoking?: string;
    social_life_style?: string;
    status?: string;
    work_status?: string;
    profile_data?: {
      general?: {
        height?: string;
        preferred_language?: string;
        working_status?: string;
      };
      lifestyle?: {
        drinking?: string;
        smoking?: string;
        religion?: string;
      };
      personality?: {
        interests?: string;
        love_language?: string;
        zodiac_sign?: string;
      };
    };
  };
}

interface LoginResponse {
  data: {
    token: string;
    token_expiry_time: string; // ISO timestamp
    user: User;
  };
}

interface AuthState {
  token: string | null;
  tokenExpiry: string | null;
  user: User | null;
  loading: boolean;
  _hasHydrated: boolean;
  error: string | null;
  setHasHydrated: (val: boolean) => void;
  updateUser: (user: User) => void;
  updateOnboarding: (progress: number) => void;
  fetchUserProfile: () => Promise<void>;

  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; progress?: number }>;
  verifyEmail: (
    code: string,
    password: string,
    password_confirmation: string
  ) => Promise<boolean>;
  signup: (
    data: User & { password: string; password_confirmation: string }
  ) => Promise<boolean>;

  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      tokenExpiry: null,
      user: null,
      loading: false,
      _hasHydrated: false,
      error: null,
      setHasHydrated: (val: boolean) => set({ _hasHydrated: val }),

      fetchUserProfile: async () => {
        const state = useAuthStore.getState();
        if (!state.token) {
          console.warn("No token available to fetch profile");
          return;
        }

        try {
          const res = await axios.get<{ data: User }>(
            `${BASE_URL}/v1/user/profile`,
            {
              headers: {
                Accept: "application/json",
                Authorization: `Bearer ${state.token}`,
              },
            }
          );

          toast.success("User profile refreshed");
          const user = res.data.data;
          const progress = Number(user.attribute?.on_boarding_progress || 0);

          set({ user });
          Cookies.set("onboarding_progress", String(progress));

          console.log(" User profile refreshed:", user);
        } catch (err) {
          toast.error("Failed to fetch user profile");
          console.error(" Failed to fetch user profile:", err);
          if (axios.isAxiosError(err) && err.response?.status === 401) {
            state.logout();
          }
        }
      },

      updateUser: (user) => {
        set({ user });
        Cookies.set(
          "onboarding_progress",
          String(user.attribute?.on_boarding_progress || 0)
        );
      },

      updateOnboarding: (progress) => {
        set((state) => {
          const updatedUser = state.user
            ? {
                ...state.user,
                attribute: {
                  ...state.user.attribute,
                  on_boarding_progress: String(progress),
                },
              }
            : null;

          if (updatedUser) {
            Cookies.set("onboarding_progress", String(progress));
          }

          return { user: updatedUser };
        });
      },

      login: async (email, password) => {
        set({ loading: true, error: null });
        console.log("login payload", email, password);

        try {
          const response = await axios.post<LoginResponse>(
            `${BASE_URL}/v1/login`,
            { email: email, password: password },
            { headers: { "Content-Type": "application/json" } }
          );

          console.log("login response:", response);
          toast.success("Login successful!");

          const progress =
            Number(response.data.data.user.attribute?.on_boarding_progress) ||
            0;

          console.log("onboarding progress:", progress);

          const { token, token_expiry_time, user } = response.data.data;
          set({ token, tokenExpiry: token_expiry_time, user, loading: false });
          Cookies.set("auth_token", token);
          Cookies.set("onboarding_progress", String(progress));
          // Fetch latest profile immediately
          await useAuthStore.getState().fetchUserProfile();
          return { success: true, progress };
        } catch (err: unknown) {
          toast.error("Login failed. Please try again.");
          console.error("Login error:", err);

          if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError<{ message?: string }>;
            set({
              error:
                axiosError.response?.data?.message ||
                "Login failed. Try again.",
              loading: false,
            });
          } else {
            set({ error: "An unexpected error occu  rred.", loading: false });
          }
          return { success: false };
        }
      },

      signup: async (data) => {
        set({ loading: true, error: null });

        try {
          const res = await axios.post(`${BASE_URL}/v1/signup`, data, {
            headers: { "Content-Type": "application/json" },
            params: { language: "en" },
          });

          console.log("Signup response:", res.data);

          // store only non-sensitive fields until verification
          set({
            user: {
              firstname: data.firstname,
              lastname: data.lastname,
              email: data.email,
              password: data.password,
              password_confirmation: data.password,
            },
            loading: false,
          });
          return true;
        } catch (err: unknown) {
          if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError<{
              message?: string;
              errors?: unknown;
            }>;
            set({
              error:
                axiosError.response?.data?.message ||
                (axiosError.response?.data?.errors
                  ? JSON.stringify(axiosError.response.data.errors)
                  : "Signup failed. Try again."),
              loading: false,
            });
          } else {
            set({ error: "An unexpected error occurred.", loading: false });
          }
          return false;
        }
      },

      verifyEmail: async (code, password, password_confirmation) => {
        set({ loading: true, error: null });
        try {
          const state = useAuthStore.getState();
          if (!state.user?.email) {
            throw new Error("Missing user email. Please signup again.");
          }

          const payload = {
            email: state.user.email,
            firstname: state.user.firstname,
            lastname: state.user.lastname,
            password,
            password_confirmation,
            token: code,
          };

          const res = await axios.post<LoginResponse>(
            `${BASE_URL}/v1/email/verify?language=en`,
            payload,
            { headers: { "Content-Type": "application/json" } }
          );

          toast.success("Email verified successfully!");
          Cookies.set("auth_token", res.data.data.token);
          console.log("auth_token set in cookies");
          Cookies.set("onboarding_progress", "0");
          console.log("onboarding_progress set in cookies");
          const { token, user } = res.data.data;
          set({ token, user, loading: false });
          console.log("success");
             await useAuthStore.getState().fetchUserProfile();
          return true;
        } catch (err: unknown) {
          if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError<{ message?: string }>;
            set({
              error:
                axiosError.response?.data?.message ||
                "Email verification failed. Try again.",
              loading: false,
            });
          } else {
            set({ error: "An unexpected error occurred.", loading: false });
          }
          return false;
        }
      },

      logout: () => {
        Cookies.remove("auth_token");
        Cookies.remove("onboarding_progress");
        set({ token: null, tokenExpiry: null, user: null, error: null });
      },

      setUser: (user) => set({ user }),
    }),
    {
      name: "auth-storage",
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      partialize: (state) => ({
        token: state.token,
        tokenExpiry: state.tokenExpiry,
        user: state.user,
      }),
    }
  )
);

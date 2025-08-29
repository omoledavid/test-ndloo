// useAuthStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios, { AxiosError } from "axios";
// import Cookies from "js-cookie";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dev-api.ndloo.com/api";

interface User {
  id?: string;
  email: string;
  firstname?: string;
  lastname?: string;
  password: string;
  password_confirmation: string;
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
  error: string | null;

  login: (email: string, password: string) => Promise<void>;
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
      error: null,

      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          const response = await axios.post<LoginResponse>(
            `${BASE_URL}/v1/login`,
            { email, password },
            { headers: { "Content-Type": "application/json" } }
          );

          console.log(response.data.data);

          const { token, token_expiry_time, user } = response.data.data;
          set({ token, tokenExpiry: token_expiry_time, user, loading: false });

          // Cookies.set("auth_token", token, { expires: 7 });
        } catch (err: unknown) {
          if (axios.isAxiosError(err)) {
            const axiosError = err as AxiosError<{ message?: string }>;
            set({
              error:
                axiosError.response?.data?.message ||
                "Login failed. Try again.",
              loading: false,
            });
          } else {
            set({ error: "An unexpected error occurred.", loading: false });
          }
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

          const { token, user } = res.data.data;
          set({ token, user, loading: false });
          // Cookies.set("auth_token", token, { expires: 7 });
          console.log("success");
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
        set({ token: null, tokenExpiry: null, user: null, error: null });
        // Cookies.remove("auth_token");
      },

      setUser: (user) => set({ user }),
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        tokenExpiry: state.tokenExpiry,
        user: state.user,
      }),
    }
  )
);

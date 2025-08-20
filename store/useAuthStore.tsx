// stores/useAuthStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  username: string;
  phone: string;
  age: number;
  wallet: number;
  gender: string;
  longitude: number | null;
  latitude: number | null;
  dob: string | null;
  language: string;
  country_id: string;
  avatar: string;
  status: number;
  active: boolean;
  pushNotice: boolean;
  is_admin: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

interface AuthState {
  token: string | null;
  user: User;
  setAuth: (token: string | null, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: {
        id: "",
        firstname: "",
        lastname: "",
        email: "",
        username: "",
        phone: "",
        age: 0,
        wallet: 0,
        gender: "",
        longitude: null,
        latitude: null,
        dob: null,
        language: "",
        country_id: "",
        avatar: "",
        status: 0,
        active: false,
        pushNotice: false,
        is_admin: false,
        created_at: "",
        updated_at: "",
        deleted_at: null,
      },
      setAuth: (token, user) => set({ token, user }),
      logout: () =>
        set({
          token: null,
          user: {
            id: "",
            firstname: "",
            lastname: "",
            email: "",
            username: "",
            phone: "",
            age: 0,
            wallet: 0,
            gender: "",
            longitude: null,
            latitude: null,
            dob: null,
            language: "",
            country_id: "",
            avatar: "",
            status: 0,
            active: false,
            pushNotice: false,
            is_admin: false,
            created_at: "",
            updated_at: "",
            deleted_at: null,
          },
        }),
    }),
    { name: "auth-storage" }
  )
);

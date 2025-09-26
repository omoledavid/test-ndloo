// store/useUserStore.ts
import { create } from "zustand";

export interface ProfileData {
  general?: {
    height?: string;
    preferred_language?: string;
    working_status?: string;
  };
  personality?: {
    interests?: string;
    love_language?: string;
    zodiac_sign?: string;
  };
  lifestyle?: {
    smoking?: string;
    drinking?: string;
    religion?: string;
  };
}

export interface UserAttribute {
  firstname: string;
  lastname: string;
  email: string;
  age: number;
  dob: string;
  sex: string;
  coins: number;
  app_language: string;
  profile_image: string;
  status: string;
  push_notice: boolean;
  is_admin: boolean;
  is_online: boolean;
  last_seen: string;
  intention: string | null;
  work_status: string | null;
  love_language: string | null;
  interests: string | null;
  education: string | null;
  religion: string | null;
  smoking: string | null;
  social_life_style: string | null;
  lat: string | null;
  long: string | null;
  call_token: string;
  push_token: string | null;
  profile_data: ProfileData;
  on_boarding_progress: number;
  created_at: string;
}

export interface UserImage {
  type: string;
  id: number;
  attributes: {
    path: string;
    name?: string;
    is_main?: boolean;
    order?: number;
    created_at?: string;
    updated_at?: string;
  };
}

export interface User {
  type: string;
  id: number;
  attribute: UserAttribute;
  relationships?: {
    images: UserImage[];
  };
}

interface UserStore {
  user: User | null;
  setUser: (user: User | null) => void;
  updateUser: (user: Partial<User>) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  updateUser: (user) =>
    set((state) =>
      state.user ? { user: { ...state.user, ...user } } : { user: user as User }
    ),
}));

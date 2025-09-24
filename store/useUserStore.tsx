// store/useUserStore.ts
import { create } from "zustand";

interface ProfileData {
  general?: {
    height?: string;
    preferred_language?: string;
    working_status?: string;
  };
  personality?: {
    love_language?: string;
    interest?: string;
    zodiac_sign?: string;
  };
  lifestyle?: {
    smoking?: string;
    drinking?: string;
    religion?: string;
    social_life_style?: string;
  };
}

interface User {
  type: string;
  id: number;
  attribute: {
    firstname: string;
    lastname: string;
    email: string;
    profile_data: ProfileData;
    [key: string]: unknown;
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

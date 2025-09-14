import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface OnboardingStoreState {
  intention: string;
  dob: string;
  gender: string;
  images: string[];
  progress: number;
  setIntention: (payload: string) => void;
  setDob: (payload: string) => void;
  setGender: (payload: string) => void;
  setImages: (payload: string[]) => void;
  setProgress: (payload: number) => void;
}

const initialState = {
  intention: "",
  dob: "",
  gender: "",
  images: [],
  progress: 1,
};

const useOnboardingStore = create(
  persist<OnboardingStoreState>(
    (set) => ({
      ...initialState,
      setIntention: (payload: string) =>
        set((state) => ({ ...state, intention: payload })),
      setDob: (payload: string) => set((state) => ({ ...state, dob: payload })),
      setGender: (payload: string) =>
        set((state) => ({ ...state, gender: payload })),
      setImages: (payload: string[]) =>
        set((state) => ({ ...state, images: payload })),
      setProgress: (payload: number) =>
        set((state) => ({ ...state, progress: payload })),
    }),
    {
      name: "onboarding",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useOnboardingStore;

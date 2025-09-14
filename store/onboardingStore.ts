import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface OnboardingStoreState {
  intention: string;
  dob: string;
  images: string[];
  progress: number;
  setIntention: (payload: string) => void;
  setDob: (payload: string) => void;
  setImages: (payload: string[]) => void;
  setProgress: (payload: number) => void;
}

const initialState = {
  intention: "",
  dob: "",
  images: [],
  progress: 1,
};

const useOnboardingStore = create(
  persist<OnboardingStoreState>(
    (set) => ({
      intention: initialState.intention,
      dob: initialState.dob,
      images: initialState.images,
      progress: initialState.progress,
      setIntention: (payload: string) =>
        set((state) => ({ ...state, intention: payload })),
      setDob: (payload: string) => set((state) => ({ ...state, dob: payload })),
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

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OnboardingState {
  progress: number;
  intention: string | null;
  dob: string | null;
  images: string[];
  setProgress: (step: number) => void;
  setIntention: (intention: string) => void;
  setDob: (dob: string) => void;
  setImages: (images: string[]) => void;
  reset: () => void;
}

const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      progress: 1,
      intention: null,
      dob: null,
      images: [],
      setProgress: (step) => set({ progress: step }),
      setIntention: (intention) => set({ intention }),
      setDob: (dob) => set({ dob }),
      setImages: (images) => set({ images }),
      reset: () => set({ progress: 1, intention: null, dob: null, images: [] }),
    }),
    { name: "onboarding" }
  )
);

export default useOnboardingStore;

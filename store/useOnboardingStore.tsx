"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OnboardingState {
  progress: number;
  intention: string | null;
  gender: string | null;
  dob: string | null;
  images: string[];
  setGender: (gender: string) => void;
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
      gender: null,
      dob: null,
      images: [],
      setProgress: (step) => set({ progress: step }),
      setIntention: (intention) => {
        console.log("selected intention", intention);

        set({ intention });
      },
      setGender: (gender) => {
        console.log("selected gender", gender);

        set({ gender });
      },
      setDob: (dob) => {
        console.log("selected dob", dob);

        set({ dob });
      },
      setImages: (images) => set({ images }),
      reset: () =>
        set({
          progress: 1,
          intention: null,
          gender: null,
          dob: null,
          images: [],
        }),
    }),
    { name: "onboarding" }
  )
);

export default useOnboardingStore;

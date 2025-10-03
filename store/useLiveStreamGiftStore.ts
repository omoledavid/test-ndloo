import { Gift } from "@/hooks/useGifts";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface GiftStoreState {
  gifts: Gift[];
  setGifts: (payload: Gift[]) => void;
}

const initialState = {
  gifts: [],
};

const useGiftStore = create(
  persist<GiftStoreState>(
    (set) => ({
      ...initialState,
      setGifts: (payload: Gift[]) =>
        set((state) => ({ ...state, gifts: payload })),
    }),
    {
      name: "gifts",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useGiftStore;

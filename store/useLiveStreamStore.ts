import { LiveStream } from "@/types/livestream";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface LivestreamState {
  myStream: LiveStream | null;
  livestreams: LiveStream[];
  currentStream: LiveStream | null;
  giftImage: string | null;
  setGiftImage: (payload: string | null) => void;
  setLivestreams: (payload: LiveStream[]) => void;
  setMyStream: (payload: LiveStream) => void;
  setCurrentStream: (payload: LiveStream | null) => void;
  clearStream: () => void;
}

const initialState = {
  livestreams: [],
  giftImage: null,
  myStream: null,
  currentStream: null,
};

const useLiveStreamStore = create(
  persist<LivestreamState>(
    (set) => ({
      ...initialState,
      setMyStream: (payload: LiveStream) =>
        set((state) => ({ ...state, myStream: payload })),
      setLivestreams: (payload: LiveStream[]) =>
        set((state) => ({ ...state, livestreams: payload })),
      setCurrentStream: (payload: LiveStream | null) =>
        set((state) => ({ ...state, currentStream: payload })),
      setGiftImage: (payload: string | null) =>
        set((state) => ({ ...state, giftImage: payload })),
      clearStream: () => set((state) => initialState),
    }),
    {
      name: "livestream",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        ...state,
        currentStream: null,
      }),
    }
  )
);

export default useLiveStreamStore;

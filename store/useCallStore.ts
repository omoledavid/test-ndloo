import { StreamVideoClient } from "@stream-io/video-react-sdk";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface CallStoreState {
  client: StreamVideoClient | null;
  setClient: (payload: StreamVideoClient | null) => void;
  clearCall: () => void;
}

const initialState = {
  client: null,
};

const useCallStore = create(
  persist<CallStoreState>(
    (set) => ({
      ...initialState,
      setClient: (payload: StreamVideoClient | null) =>
        set((state) => ({ ...state, client: payload })),
      clearCall: () => set((state) => initialState),
    }),
    {
      name: "call",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useCallStore;

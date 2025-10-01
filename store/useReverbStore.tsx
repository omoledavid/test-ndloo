// store/useReverbStore.ts
"use client";

import { create } from "zustand";
import type { Channel } from "pusher-js";
import Pusher from "pusher-js";
import { reverbClient } from "@/utils/reverbClient";
import toast from "react-hot-toast";

interface ReverbState {
  pusher: Pusher | null;
  isConnected: boolean;
  connect: (token: string) => void;
  disconnect: () => void;
  subscribe: (channel: string) => Channel | null;
  unsubscribe: (channel: string) => void;
}

export const useReverbStore = create<ReverbState>((set, get) => ({
  pusher: null,
  isConnected: false,

  connect: (token: string) => {
    const client = reverbClient.connect(token);

    client.connection.bind("connected", () => {
      // console.log("[ReverbStore] Connected to Reverb");
      toast.success("connected to reverb successful");
      set({ isConnected: true });
    });

    client.connection.bind("disconnected", () => {
      console.log("[ReverbStore] Disconnected");
      set({ isConnected: false });
    });

    set({ pusher: client });
  },

  disconnect: () => {
    reverbClient.disconnect();
    set({ pusher: null, isConnected: false });
  },

  subscribe: (channelName: string) => {
    const { pusher } = get();
    if (!pusher) {
      console.warn("[ReverbStore] Tried to subscribe before connect");
      return null;
    }
    return pusher.subscribe(channelName);
  },

  unsubscribe: (channelName: string) => {
    const { pusher } = get();
    if (pusher) {
      pusher.unsubscribe(channelName);
    }
  },
}));

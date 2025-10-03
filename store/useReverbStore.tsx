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
      toast.success("Reverb Connected");
      set({ isConnected: true });
    });

    client.connection.bind("disconnected", () => {
      toast.error("Reverb disconnected");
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

    const channel = pusher.subscribe(channelName);

    channel.bind("pusher:subscription_succeeded", () => {
      toast.success(`✅ Subscribed to ${channelName}`);
      console.log(`[ReverbStore] Subscription succeeded: ${channelName}`);
    });

    channel.bind("pusher:subscription_error", (err: unknown) => {
      toast.error(`❌ Subscription failed: ${channelName}`);
      console.error("[ReverbStore] Subscription error:", err);
    });

    // 🔥 Debug: catch all events
    channel.bind_global((event: string, data: unknown) => {
      console.log(
        `[ReverbStore] Event received on ${channelName}:`,
        event,
        data
      );
      toast(`📩 ${event}`);
    });

    return channel;
  },

  unsubscribe: (channelName: string) => {
    const { pusher } = get();
    if (pusher) {
      pusher.unsubscribe(channelName);
      toast.success(`successful Unsubscribe to channel: ${channelName}`);
    }
  },
}));

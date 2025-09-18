// store/useMessageStore.ts
"use client";

import { create } from "zustand";

interface Message {
  id: string;
  senderId: number;
  recipientId: number;
  content: string;
  createdAt: string;
}

interface MessageStore {
  messages: Message[];
  addMessage: (msg: Message) => void;
  clearMessages: () => void;
}

export const useMessageStore = create<MessageStore>((set) => ({
  messages: [],
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  clearMessages: () => set({ messages: [] }),
}));

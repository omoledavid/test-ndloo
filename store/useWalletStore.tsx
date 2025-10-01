// store/useWalletStore.ts
import { create } from "zustand";

interface WalletState {
  walletBalance: number;
  setWalletBalance: (balance: number) => void;
}

export const useWalletStore = create<WalletState>((set) => ({
  walletBalance: 12,
  setWalletBalance: (balance) => set({ walletBalance: balance }),
}));

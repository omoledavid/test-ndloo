// store/useTransactionList.ts
import { create } from "zustand";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "./useAuthStore";

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://dev-api.ndloo.com/api";

export interface Transaction {
  id: string;
  type: string; // deposit, withdraw, purchase, etc.
  amount: number;
  status: string;
  created_at: string;
//   [key: string]: any; // fallback for unknown fields
}

interface TransactionListState {
  transactions: Transaction[];
  loading: boolean;
  error: string | null;
  fetchTransactions: () => Promise<void>;
}

export const useTransactionList = create<TransactionListState>((set) => ({
  transactions: [],
  loading: false,
  error: null,

  fetchTransactions: async () => {
    set({ loading: true, error: null });
    try {
      const token = useAuthStore.getState().token;
      if (!token) throw new Error("Unauthorized: No token found");

      const response = await axios.get(`${BASE_URL}/v1/user/transactions`, {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      set({ transactions: response.data.data || [], loading: false });
    } catch (err) {
      const error =
        err instanceof AxiosError
          ? err.response?.data?.message || err.message
          : "Something went wrong";
      set({ error, loading: false });
    }
  },
}));

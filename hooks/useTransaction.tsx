// hooks/useTransactions.ts
import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

//
// ---------- API Response Types ----------
//

export interface GiftAttribute {
  name: string;
  slug: string;
  description: string;
  image_url: string;
  animation_url: string | null;
  price: string;
  category: string;
  is_active: boolean;
  popularity_score: number;
  created_at: string;
  updated_at: string;
  formatted_price: string;
}

export interface Gift {
  type: "gift";
  id: number;
  attribute: GiftAttribute;
}

export interface RecentGift {
  id: number;
  gift: Gift;
  sender: {
    id: number;
    firstname: string;
    lastname: string;
    profile_image: string;
  };
  amount: string;
  received_at: string;
  message: string | null;
}

export interface TransactionAttributes {
  transaction_id: string;
  type: string;
  status: string;
  amount: string;
  formatted_amount: string;
  signed_amount: string;
  currency: string;
  description: string;
  payment_method: string | null;
  external_transaction_id: string | null;
  balance_before: string;
  balance_after: string;
  metadata: Record<string, unknown>;
  reference_type: string | null;
  reference_id: number | null;
  processed_at: string;
  expires_at: string | null;
  created_at: string;
  updated_at: string;
  is_completed: boolean;
  is_pending: boolean;
  is_failed: boolean;
  is_cancelled: boolean;
  is_expired: boolean;
  is_credit: boolean;
  is_debit: boolean;
  is_gift: boolean;
  is_deposit: boolean;
  is_withdrawal: boolean;
  is_refund: boolean;
  is_bonus: boolean;
  is_penalty: boolean;
  can_be_cancelled: boolean;
  can_be_refunded: boolean;
}

export interface Transaction {
  type: "transaction";
  id: number;
  attributes: TransactionAttributes;
  relationships: {
    gift: Gift | null;
  };
}

export interface TransactionsResponse {
  status: string;
  message: string;
  data: {
    recent_gifts: RecentGift[];
    transactions: Transaction[];
  };
}

//
// ---------- Hook ----------
//

export const useTransactions = () => {
  const { token } = useAuthStore();
  const [data, setData] = useState<TransactionsResponse["data"] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    const fetchTransactions = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await axios.get<TransactionsResponse>(
          "https://dev-api.ndloo.com/api/v1/user/transactions",
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setData(res.data.data);
      } catch (err) {
        const axiosError = err as AxiosError<{ message?: string }>;
        setError(
          axiosError.response?.data?.message ||
            axiosError.message ||
            "An error occurred"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [token]);

  return { data, loading, error };
};

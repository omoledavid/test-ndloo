import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

interface WithdrawPayload {
  sender_amount: number;
  sender_currency: string;
  receiver_currency: string;
  receiver_amount: string;
  receiver_account_num: string;
  receiver_sort_code: string;
  receiver_account_name: string;
  transfer_receiver_type: "personal" | "business";
  receiver_country_code: string;
  transfer_method: "bank" | "wallet";
}

interface WithdrawResponse {
  status: string;
  message: string;
  data: {
    message: string;
    status: boolean;
    status_code: number;
    transaction_reference?: string;
    amount?: number;
  };
}

export const useWithdraw = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WithdrawResponse | null>(null);
  const { token } = useAuthStore();

  const withdraw = async (payload: WithdrawPayload) => {
    if (!token) {
      setError("User not authenticated");
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const { data } = await axios.post<WithdrawResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/withdrawals`,
        payload,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(data);
      return data;
    } catch (err) {
      const axiosError = err as AxiosError<{ message?: string }>;
      const message =
        axiosError.response?.data?.message ??
        axiosError.message ??
        "Failed to process withdrawal";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    withdraw,
    result,
    loading,
    error,
  };
};

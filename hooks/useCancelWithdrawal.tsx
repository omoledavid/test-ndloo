import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

interface CancelWithdrawalResponse {
  status: string;
  message: string;
  data?: {
    message?: string;
    status?: boolean;
    status_code?: number;
  };
}

export const useCancelWithdrawal = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CancelWithdrawalResponse | null>(null);
  const { token } = useAuthStore();

  const cancelWithdrawal = async (withdrawalId: string | number) => {
    if (!token) {
      setError("User not authenticated");
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      const { data } = await axios.post<CancelWithdrawalResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/withdrawals/${withdrawalId}/cancel`,
        {},
        {
          headers: {
            Accept: "application/json",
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
        "Failed to cancel withdrawal";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    cancelWithdrawal,
    result,
    loading,
    error,
  };
};

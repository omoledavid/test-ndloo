import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

interface VerifyAccountPayload {
  list_code: string;
  bank_code: string;
  country_code: string;
  account_number: string;
}

interface VerifyAccountResponse {
  status: string;
  message: string;
  data: {
    message: string;
    status: boolean;
    status_code: number;
    account_name: string;
    account_number: string;
    bank_name: string;
  };
}

export const useVerifyAccount = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VerifyAccountResponse | null>(null);
  const { token } = useAuthStore();

  const verifyAccount = async (
    payload: VerifyAccountPayload
  ): Promise<VerifyAccountResponse | null> => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post<VerifyAccountResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/payments/verify-account`,
        payload,
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setResult(response.data);
      return response.data;
    } catch (err) {
      const axiosError = err as AxiosError<{ message?: string }>;
      const message =
        axiosError.response?.data?.message ||
        axiosError.message ||
        "Failed to verify account";
      setError(message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    verifyAccount,
    result,
    loading,
    error,
  };
};

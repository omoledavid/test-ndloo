"use client";

import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

// ----------------------
// Types
// ----------------------

export interface Bank {
  bank_name: string;
  bank_code: string;
  list_code: string;
}

export interface SupportedBanksResponse {
  status: string;
  message: string;
  data: {
    data: Bank[];
  };
}

interface UseSupportedBanksResult {
  banks: Bank[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

// ----------------------
// Hook
// ----------------------

export const useSupportedBanks = (): UseSupportedBanksResult => {
  const [banks, setBanks] = useState<Bank[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const token = useAuthStore((state) => state.token);

  const fetchSupportedBanks = async () => {
    if (!token) {
      setError("User is not authenticated.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await axios.get<SupportedBanksResponse>(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/payments/supported/withdrawal-banks`,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setBanks(response.data.data.data);
    } catch (err) {
      const axiosError = err as AxiosError<{ message?: string }>;
      const errorMessage =
        axiosError.response?.data?.message ||
        axiosError.message ||
        "Failed to fetch supported banks.";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchSupportedBanks();
    }
  }, [token]);

  return { banks, loading, error, refetch: fetchSupportedBanks };
};

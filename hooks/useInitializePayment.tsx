"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/useAuthStore";

interface Customer {
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
}

interface MobileMoney {
  network: string;
  phone: string;
}

export interface InitPaymentOptions {
  amount: string | number;
  currency: string;
  customer: Customer;
  country_code: string;
  payment_method: "bank_transfer" | "mobile_money";
  bank_name?: string;
  mobile_money?: MobileMoney;
}

interface BankTransferData {
  status: "success";
  message: string;
  payment_id: string;
  reference: string;
  payment_reference: string;
  account_number: string;
  bank_name: string;
  account_name: string;
  amount: string;
  account_type: string;
  currency: string;
}

interface MobileMoneyData {
  status: "success";
  message: string;
  payment_id: string;
  reference: string;
  authorization_url: string | null;
  access_code: string | null;
}

export type PaymentData = BankTransferData | MobileMoneyData;
interface PaymentResponse {
  status: string;
  message: string;
  data: PaymentData;
}

export function useInitializePayment() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<PaymentResponse | null>(null);
  const { token } = useAuthStore();

  const initializePayment = async (options: InitPaymentOptions) => {
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("amount", String(options.amount));
      formData.append("currency", options.currency);

      formData.append("customer[email]", options.customer.email);
      formData.append("customer[first_name]", options.customer.first_name);
      formData.append("customer[last_name]", options.customer.last_name);
      formData.append("customer[phone]", options.customer.phone);

      formData.append("country_code", options.country_code);
      formData.append("payment_method", options.payment_method);

      if (options.payment_method === "bank_transfer" && options.bank_name) {
        formData.append("bank_name", options.bank_name);
      }

      if (options.payment_method === "mobile_money" && options.mobile_money) {
        formData.append("mobile_money[network]", options.mobile_money.network);
        formData.append("mobile_money[phone]", options.mobile_money.phone);
      }

      for (const [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
      }

      const res = await axios.post<PaymentResponse>(
        "https://dev-api.ndloo.com/api/v1/user/payments/initialize",
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("Payment initialized successfully");
      setResponse(res.data);
      return res.data;
    } catch (err) {
      toast.error("Failed to initialize payment");
      const axiosErr = err as AxiosError<{ message: string }>;
      setError(
        axiosErr.response?.data?.message || "Payment initialization failed"
      );
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { initializePayment, loading, error, response };
}

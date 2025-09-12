"use client";

import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";

interface PaymentData {
  payment_id: string;
  reference: string;
  payment_reference: string;
  account_number: string;
  bank_name: string;
  account_name: string;
  amount: string;
  account_type: string;
  currency: string;
  status: string;
  message: string;
}

interface PaymentInstructionsModalProps {
  open: boolean;
  onClose: () => void;
  paymentData: PaymentData | null;
  token: string | null;
}

export default function PaymentInstructionsModal({
  open,
  onClose,
  paymentData,
  token,
}: PaymentInstructionsModalProps) {
  const [status, setStatus] = useState(paymentData?.status || "pending");
  const [loading, setLoading] = useState(false);

  // 🔄 Poll payment status every 10s
  useEffect(() => {
    if (!paymentData?.payment_id || !open) return;

    const interval = setInterval(async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://dev-api.ndloo.com/api/v1/user/payments/${paymentData.payment_id}`,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.data?.data?.status) {
          setStatus(res.data.data.status);

          if (res.data.data.status === "paid") {
            clearInterval(interval); // ✅ stop polling
          }
        }
      } catch (err) {
        const error = err as AxiosError;
        console.error("Polling Error:", error.message);
      } finally {
        setLoading(false);
      }
    }, 10000); // 10s

    return () => clearInterval(interval);
  }, [paymentData, token, open]);

  if (!open || !paymentData) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex text-black items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Payment Instructions</h2>

        <div className="space-y-2">
          <p>
            <strong>Bank:</strong> {paymentData.bank_name}
          </p>
          <p>
            <strong>Account Number:</strong> {paymentData.account_number}
          </p>
          <p>
            <strong>Account Name:</strong> {paymentData.account_name}
          </p>
          <p>
            <strong>Amount:</strong> {paymentData.amount} {paymentData.currency}
          </p>
          {/* <p>
            <strong>Reference:</strong> {paymentData.reference}
          </p> */}
          <p>
            <strong>Status:</strong>{" "}
            <span
              className={
                status === "paid"
                  ? "text-green-600 font-bold"
                  : "text-yellow-600"
              }>
              {status}
            </span>
          </p>
        </div>

        {loading && (
          <p className="text-sm text-gray-500 mt-2">
            Checking payment status...
          </p>
        )}

        {status === "paid" && (
          <div className="mt-4 p-2 bg-green-100 text-green-800 rounded">
            ✅ Payment Confirmed
          </div>
        )}

        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

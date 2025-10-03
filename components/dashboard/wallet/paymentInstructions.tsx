"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";
import { PaymentData } from "@/types/payment";
import toast from "react-hot-toast";

interface PaymentInstructionsModalProps {
  open: boolean;
  onClose: () => void;
  paymentData: PaymentData | null;
  token: string | null;
  onPaymentSuccess?: () => void; // ✅ new prop
}

export default function PaymentInstructionsModal({
  open,
  onClose,
  paymentData,
  token,
  onPaymentSuccess,
}: PaymentInstructionsModalProps) {
  const [status, setStatus] = useState(paymentData?.status || "pending");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!paymentData?.payment_reference || !token) return;
    try {
      setLoading(true);

      const res = await axios.post(
        `https://dev-api.ndloo.com/api/v1/user/payments/verify`,
        { reference: paymentData.payment_reference },
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data?.data?.status) {
        const newStatus = res.data.data.status;

        setStatus(newStatus);

        if (newStatus === "paid") {
          console.log("✅ Payment verified, Ndloo will credit your bits");
          toast.success(`Payment verified, Ndloo will credit your bits`);
          // Trigger balance refresh in parent
          if (onPaymentSuccess) {
            onPaymentSuccess();
          }

          // Auto-close after short delay
          setTimeout(() => {
            onClose();
          }, 1500);
        }
      }
    } catch (err) {
      const error = err as AxiosError;
      toast.error(`${error.message}`);
      console.error("Verify Error:", error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!open || !paymentData) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex text-black items-center justify-center z-90">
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

        {status === "paid" && (
          <div className="mt-4 p-2 bg-green-100 text-green-800 rounded">
            Payment Confirmed — updating balance...
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex justify-end gap-2">
          {status !== "paid" && (
            <button
              onClick={handleVerify}
              disabled={loading}
              className="px-4 py-2 rounded-lg cursor-pointer bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white font-semibold disabled:opacity-50">
              {loading ? "Verifying..." : "Verify Payment"}
            </button>
          )}
          <button
            onClick={onClose}
            className="px-4 py-2 cursor-pointer rounded-lg bg-gray-200 hover:bg-gray-300">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

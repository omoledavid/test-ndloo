"use client";

import { useState } from "react";
import Image from "next/image";
import useCheckout, { BaniPopUpType, EventResponse } from "bani-react";
import axios, { AxiosError } from "axios";
import coin from "@/public/icons/ndlooBits.svg";
import { useAuthStore } from "@/store/useAuthStore";
import PaymentInstructionsModal from "./paymentInstructions"; //  import the modal we built
import { PaymentData } from "@/types/payment";

interface Package {
  id: number;
  label: string;
  price: string;
  bits: number;
}
export interface PaymentInitData {
  payment_id: string;
  payment_reference: string;
  account_name: string;
  account_number: string;
  account_type: string;
  bank_name: string;
  amount: string;
  currency: string;
  expires_at: string;
}

interface NdlooBitsModalProps {
  onClose: () => void;
}

const starterPackages: Package[] = [
  { id: 1, label: "120 Bits", price: "₦4,000", bits: 120 },
  { id: 2, label: "140 Bits", price: "₦8,000", bits: 140 },
  { id: 3, label: "160 Bits", price: "₦12,000", bits: 160 },
  { id: 4, label: "180 Bits", price: "₦18,000", bits: 180 },
  { id: 5, label: "200 Bits", price: "₦40,000", bits: 200 },
];

const vipPackages: Package[] = [
  { id: 6, label: "140 Bits", price: "₦4,000", bits: 140 },
  { id: 7, label: "160 Bits", price: "₦8,000", bits: 160 },
  { id: 8, label: "180 Bits", price: "₦12,000", bits: 180 },
  { id: 9, label: "200 Bits", price: "₦18,000", bits: 200 },
  { id: 10, label: "220 Bits", price: "₦40,000", bits: 220 },
];

function NdlooBitsModal({ onClose }: NdlooBitsModalProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  //  State for Payment Instructions modal
  const [showInstructions, setShowInstructions] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);

  const { token } = useAuthStore();
  const user = useAuthStore((state) => state.user);

  const handleOnClose = (response: EventResponse) => {
    console.log("On close: ", response);
  };

  const handleOnSuccess = (response: EventResponse) => {
    console.log("On Success: ", response);
  };

  //  API call to initialize payment
  const initiatePayment = async (bits: number) => {
    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("amount", String(bits));
      formData.append("currency", "NGN");
      formData.append(
        "customer[email]",
        user?.attribute?.email || "test@mail.com"
      );
      formData.append(
        "customer[first_name]",
        user?.attribute?.firstname || "John"
      );
      formData.append(
        "customer[last_name]",
        user?.attribute?.lastname || "Doe"
      );
      formData.append("customer[phone]", user?.phone || "+2348000000000");
      formData.append("country_code", "NG");
      formData.append("payment_method", "bank_transfer");
      formData.append("bank_name", "wema");

      console.log(" Sending form-data:", [...formData.entries()]);
      console.log(" Token being sent:", token);

      const response = await axios.post(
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

      console.log(" Payment Init Response:", response.data);
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError<{
          message?: string;
          status?: string;
        }>;
        console.error(
          " Payment Init Error:",
          axiosError.response?.data || axiosError.message
        );
      } else {
        console.error(" Unexpected Error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  const handlePurchase = async () => {
    if (!selected) return;

    const pkg =
      [...starterPackages, ...vipPackages].find((p) => p.id === selected) ||
      null;

    if (!pkg) return;

    const amount = pkg.bits;

    // ✅ Step 1: initialize payment via API
    const initResponse = await initiatePayment(amount);

    console.log("init response", initResponse);

    if (initResponse?.status === "success") {
      // ✅ Step 2: open PaymentInstructionsModal
      setPaymentData(initResponse.data as PaymentData);
      setShowInstructions(true);
    }
  };

  const renderPackages = (packages: Package[]) => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {packages.map((pkg) => (
        <div
          key={pkg.id}
          onClick={() => setSelected(pkg.id)}
          className={`cursor-pointer rounded-xl p-4 flex flex-col justify-center items-center transition ${
            selected === pkg.id
              ? "border-[#FF0000] border-3"
              : "border-gray-300 border"
          }`}>
          <Image src={coin} alt="coin" className="w-10 h-10 mb-2" />
          <span className="text-sm font-semibold whitespace-nowrap">
            {pkg.label}
          </span>
          <span className="text-xs text-gray-600 whitespace-nowrap">
            {pkg.price}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[70] flex items-end bg-black/60 backdrop-blur-sm">
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md bg-white rounded-t-2xl p-6 flex flex-col max-h-[70vh] text-black overflow-y-auto
     md:mb-0 safe-area-inset-bottom">
          <div className="p-6 flex-1 overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">Buy Ndloo bits</h2>

            <p className="font-medium mb-2">For starters</p>
            {renderPackages(starterPackages)}

            <p className="font-medium mt-6 mb-2">VIPs</p>
            {renderPackages(vipPackages)}
          </div>
          {/* sticky footer */}
          <div className="p-6 border-t bg-white sticky bottom-0">
            <button
              disabled={!selected || loading}
              onClick={handlePurchase}
              className="w-full bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white py-3 cursor-pointer rounded-xl font-semibold disabled:opacity-50">
              {loading
                ? "Processing..."
                : selected
                ? `Buy ${
                    [...starterPackages, ...vipPackages].find(
                      (p) => p.id === selected
                    )?.label
                  }`
                : "Select a package"}
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Payment Instructions Modal */}
      <PaymentInstructionsModal
        open={showInstructions}
        onClose={() => setShowInstructions(false)}
        paymentData={paymentData}
        token={token}
      />
    </>
  );
}

export default NdlooBitsModal;

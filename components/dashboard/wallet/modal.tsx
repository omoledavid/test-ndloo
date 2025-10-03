"use client";

import { useState } from "react";
import Image from "next/image";
import { EventResponse } from "bani-react";
import coin from "@/public/icons/ndlooBits.svg";
import { useAuthStore } from "@/store/useAuthStore";
import PaymentInstructionsModal from "./paymentInstructions";
import { PaymentData, PaymentOption } from "@/types/payment";
import {
  InitPaymentOptions,
  useInitializePayment,
} from "@/hooks/useInitializePayment";
import BankSelectionModal from "./bankSelectionModal";
import toast from "react-hot-toast";

interface Package {
  id: number;
  label: string;
  price: string;
  bits: number;
}

export interface NdlooBitsModalProps {
  onClose: () => void;
}

// export type PaymentOption =
//   | { type: "bank"; label: string }
//   | { type: "mobile_money"; label: string };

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

  const { initializePayment } = useInitializePayment();
  const [showInstructions, setShowInstructions] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);

  const [showBankModal, setShowBankModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<PaymentOption | null>(
    null
  );

  const { token, user } = useAuthStore();

  const handleOnClose = (response: EventResponse) => {
    console.log("On close: ", response);
  };

  const handleOnSuccess = (response: EventResponse) => {
    console.log("On Success: ", response);
  };

  // 🔑 Step 1: Handle package selection → then payment method → then initialize
  const handleTestPayment = async (method?: PaymentOption) => {
    console.log("method passed", method);

    if (!selected) {
      toast.error("Please select a package first");
      return;
    }

    const selectedMethodFinal = method || selectedMethod;
    if (!selectedMethodFinal) {
      setShowBankModal(true);
      return;
    }

    const pkg = [...starterPackages, ...vipPackages].find(
      (p) => p.id === selected
    );
    if (!pkg) return;

    const amount = parseInt(pkg.price.replace(/[₦,]/g, ""), 10);

    try {
      setLoading(true);

      let payload: InitPaymentOptions;

      if (selectedMethodFinal.type === "bank") {
        payload = {
          amount,
          currency: "NGN",
          country_code: "NG",
          payment_method: "bank_transfer", // ✅ literal type
          bank_name: selectedMethodFinal.label,
          customer: {
            email: user?.attribute?.email || "test@mail.com",
            first_name: user?.attribute?.firstname || "John",
            last_name: user?.attribute?.lastname || "Doe",
            phone: user?.phone || "+2348000000000",
          },
        };
      } else {
        payload = {
          amount,
          currency: "ZMW",
          country_code: "ZM",
          payment_method: "mobile_money", // ✅ literal type
          mobile_money: {
            network: selectedMethodFinal.label,
            phone: user?.phone || "+260966750759",
          },
          customer: {
            email: user?.attribute?.email || "test@mail.com",
            first_name: user?.attribute?.firstname || "John",
            last_name: user?.attribute?.lastname || "Doe",
            phone: user?.phone || "+260966751759",
          },
        };
      }

      const res = await initializePayment(payload);

      if (res?.status === "success") {
        toast.success("payment initialized");
        setPaymentData(res.data as PaymentData);
        setShowInstructions(true);
      }
    } catch (e) {
      console.error("❌ Hook Error:", e);
    } finally {
      setLoading(false);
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
        className="fixed inset-0 z-[70] flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm">
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-full md:max-w-lg bg-white rounded-t-2xl md:rounded-2xl p-6 flex flex-col max-h-[70vh] text-black overflow-y-auto safe-area-inset-bottom">
          {/* Content */}
          <div className="p-6 flex-1 overflow-y-auto">
            <h2 className="text-lg font-bold mb-4">Buy Ndloo bits</h2>

            <p className="font-medium mb-2">For starters</p>
            {renderPackages(starterPackages)}

            <p className="font-medium mt-6 mb-2">VIPs</p>
            {renderPackages(vipPackages)}
          </div>

          {/* sticky footer */}
          <div className="p-6 bg-white sticky bottom-0 md:static">
            <button
              disabled={!selected || loading}
              onClick={() => handleTestPayment()}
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

      {/* Bank/MoMo selection modal */}
      <BankSelectionModal
        open={showBankModal}
        onClose={() => setShowBankModal(false)}
        onSelect={async (method) => {
          setSelectedMethod(method);
          setShowBankModal(false); // close modal
          await handleTestPayment(method); // pass method directly
        }}
      />
    </>
  );
}

export default NdlooBitsModal;

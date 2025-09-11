"use client";

import { useState } from "react";
import Image from "next/image";
import useCheckout, { BaniPopUpType, EventResponse } from "bani-react";
import coin from "@/public/icons/ndlooBits.svg";
import { useAuthStore } from "@/store/useAuthStore"; // ✅ your zustand store

interface Package {
  id: number;
  label: string;
  price: string;
  bits: number;
}

interface NdlooBitsModalProps {
  onClose: () => void;
}

const starterPackages: Package[] = [
  { id: 1, label: "40 Bits", price: "₦4,000", bits: 40 },
  { id: 2, label: "80 Bits", price: "₦8,000", bits: 80 },
  { id: 3, label: "120 Bits", price: "₦12,000", bits: 120 },
  { id: 4, label: "160 Bits", price: "₦18,000", bits: 160 },
  { id: 5, label: "200 Bits", price: "₦40,000", bits: 200 },
];

const vipPackages: Package[] = [
  { id: 6, label: "60 Bits", price: "₦4,000", bits: 60 },
  { id: 7, label: "100 Bits", price: "₦8,000", bits: 100 },
  { id: 8, label: "140 Bits", price: "₦12,000", bits: 140 },
  { id: 9, label: "180 Bits", price: "₦18,000", bits: 180 },
  { id: 10, label: "220 Bits", price: "₦40,000", bits: 220 },
];

function NdlooBitsModal({ onClose }: NdlooBitsModalProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const { BaniPopUp } = useCheckout();
  const token = useAuthStore((state) => state.token); // ✅ get auth token
  const user = useAuthStore((state) => state.user); // ✅ user info for email/name
  console.log("user from ");
  

  const handleOnClose = (response: EventResponse) => {
    console.log("On close: ", response);
  };

  const handleOnSuccess = (response: EventResponse) => {
    console.log("On Success: ", response);
    // You can confirm payment with your backend here
  };

  // ✅ API call to initialize payment
  const initiatePayment = async (bits: number) => {
    console.log("Auth token from store:", token);

    try {
      setLoading(true);

      if (!token) {
        throw new Error("Auth token missing. Please login again.");
      }

      const formData = new FormData();
      formData.append("amount", String(bits)); // ✅ amount now comes from bits
      formData.append("currency", "NGN");
      formData.append("customer[email]", user?.email || "test@mail.com");
      formData.append("customer[first_name]", user?.firstname || "John");
      formData.append("customer[last_name]", user?.lastname || "Doe");
      formData.append("customer[phone]", user?.phone || "+2348000000000");
      formData.append("country_code", "NG");
      formData.append("payment_method", "bank_transfer");
      formData.append("bank_name", "wema");

      const response = await fetch(
        "https://dev-api.ndloo.com/api/v1/user/payments/initialize",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`, // ✅ ensure token is attached
          },
          body: formData,
        }
      );

      const data = await response.json();
      console.log("Payment Init Response:", data);

      return data;
    } catch (error) {
      console.error("Payment Init Error:", error);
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
      // ✅ Step 2: trigger BaniPopUp
      const data: BaniPopUpType = {
        amount: String(amount),
        phoneNumber: user?.phone || "+2348000000000",
        email: user?.email || "test@mail.com",
        firstName: user?.firstname || "John",
        lastName: user?.lastname || "Doe",
        merchantKey: "pub_test_EGB9QD8TQPV0ZD", // your merchant public key
        metadata: { custom_ref: initResponse.data.payment_reference },
        onClose: handleOnClose,
        callback: handleOnSuccess,
      };

      BaniPopUp(data);
    }
  };

  const renderPackages = (packages: Package[]) => (
    <div className="flex gap-4 flex-wrap md:flex-nowrap justify-center md:justify-start">
      {packages.map((pkg) => (
        <div
          key={pkg.id}
          onClick={() => setSelected(pkg.id)}
          className={`cursor-pointer rounded-xl p-4 flex flex-col justify-center items-center w-[120px] transition ${
            selected === pkg.id
              ? "border-[#FF0000] border-3"
              : "border-gray-300"
          }`}>
          <Image src={coin} alt="coin" className="w-10 h-10 mb-2" />
          <span className="text-sm font-semibold whitespace-nowrap ">
            {pkg.label}
          </span>
          <span className="text-xs text-gray-600 whitespace-nowrap ">
            {pkg.price}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 flex text-black w-[100%] mx-auto items-center justify-center bg-black/50 bg-opacity-80 z-50">
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white modal-packages rounded-2xl p-8 w-[600px]">
        <h2 className="text-lg font-bold mb-4">Buy Ndloo bits</h2>

        <p className="font-medium mb-2">For starters</p>
        {renderPackages(starterPackages)}

        <p className="font-medium mt-6 mb-2">VIPs</p>
        {renderPackages(vipPackages)}

        <button
          disabled={!selected || loading}
          onClick={handlePurchase}
          className="mt-6 w-full bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white py-3 cursor-pointer rounded-xl font-semibold disabled:opacity-50">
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
  );
}

export default NdlooBitsModal;

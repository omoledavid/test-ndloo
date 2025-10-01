"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import axios from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import toast from "react-hot-toast";
import { PaymentOption } from "@/types/payment";

interface Bank {
  bank_name: string;
  currency: string;
  bank_logo: string | null;
  widget_enabled: boolean;
}

interface MomoNetwork {
  momo_network: string;
  momo_currency: string;
  momo_country: string[];
  momo_status: string;
  momo_logo: string | null;
  otp_required: boolean;
}


interface BankSelectionModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (option: PaymentOption) => void; // ✅ strongly typed
}

export default function BankSelectionModal({
  open,
  onClose,
  onSelect,
}: BankSelectionModalProps) {
  const [loading, setLoading] = useState(false);
  const [banks, setBanks] = useState<Bank[]>([]);
  const [momoNetworks, setMomoNetworks] = useState<MomoNetwork[]>([]);
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (!open) return;

    const fetchOptions = async () => {
      try {
        setLoading(true);

        // ✅ Fetch banks
        const banksRes = await axios.get(
          "https://dev-api.ndloo.com/api/v1/user/payments/supported/banks",
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.success("Bank Payment options loaded");
        setBanks(banksRes.data.data.data || []);

        // ✅ Fetch momo networks
        const momoRes = await axios.get(
          "https://dev-api.ndloo.com/api/v1/user/payments/supported/momo-networks",
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.success("Momo Payment options loaded");
        setMomoNetworks(momoRes.data.data.data || []);
      } catch (err) {
        toast.error("Failed to load payment options");
        console.error("❌ Failed to load payment options:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOptions();
  }, [open, token]);

  if (!open) return null;

  const renderBankItem = (bank: Bank) => (
    <li
      key={bank.bank_name}
      className="p-3 border rounded cursor-pointer flex items-center gap-2 hover:bg-gray-100"
      onClick={() => {
        onSelect({
          type: "bank",
          label: bank.bank_name,
          logo: bank.bank_logo,
        });
        onClose();
      }}>
      {bank.bank_logo && (
        <Image
          src={bank.bank_logo}
          alt={bank.bank_name}
          width={32}
          height={32}
          className="rounded"
        />
      )}
      <span className="capitalize">{bank.bank_name}</span>
    </li>
  );

  const renderMomoItem = (momo: MomoNetwork) => (
    <li
      key={momo.momo_network}
      className="p-3 border rounded cursor-pointer flex items-center gap-2 hover:bg-gray-100"
      onClick={() => {
        onSelect({
          type: "momo",
          label: momo.momo_network,
          logo: momo.momo_logo,
          //   extra: momo,
        });
        onClose();
      }}>
      {momo.momo_logo && (
        <Image
          src={momo.momo_logo}
          alt={momo.momo_network}
          width={32}
          height={32}
          className="rounded"
        />
      )}
      <span className="capitalize">{momo.momo_network}</span>
      <span className="text-xs text-gray-500">
        ({momo.momo_currency} - {momo.momo_country.join(",")})
      </span>
    </li>
  );

  return (
    <div className="fixed inset-0 z-[80] flex items-center text-black justify-center bg-black/60">
      <div className="bg-white rounded-xl p-6 w-full max-w-sm max-h-[80vh] overflow-y-auto">
        <h2 className="text-lg font-bold mb-4">Select Payment Method</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <h3 className="text-sm font-semibold mb-2">Banks</h3>
            <ul className="space-y-2 mb-4">{banks.map(renderBankItem)}</ul>

            <h3 className="text-sm font-semibold mb-2">Mobile Money</h3>
            <ul className="space-y-2">{momoNetworks.map(renderMomoItem)}</ul>
          </>
        )}

        <button
          onClick={onClose}
          className="mt-4 w-full bg-gray-200 rounded p-2">
          Cancel
        </button>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import gown from "@/public/images/gownGift.svg";
import { useTransactions } from "@/hooks/useTransaction";
import { useState } from "react";

export default function TransactionsList() {
  const { data, loading, error } = useTransactions();
  const [visibleCount, setVisibleCount] = useState(10);

  console.log("transaction list", data);
  

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!data?.transactions.length)
    return <p className="text-center">No transactions yet.</p>;

  const visibleTransactions = data.transactions.slice(0, visibleCount);

  return (
    <div className="space-y-4">
      {visibleTransactions.map((tx) => {
        const gift = tx.relationships?.gift?.attribute;

        return (
          <div
            key={tx.id}
            className="flex items-center justify-between p-4 rounded-lg text-black bg-white">
            {/* Left side - Gift Icon + Name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100">
                <Image
                  src={gift?.image_url || gown}
                  alt={gift?.name || "gift"}
                  width={24}
                  height={24}
                  className="object-cover"
                />
              </div>
              <span className="capitalize truncate max-w-[120px]">
                {gift?.name || tx.attributes.type}
              </span>
            </div>

            {/* Right side - Amount + Date */}
            <div className="text-right">
              <p className="font-semibold">{tx.attributes.signed_amount}</p>
              <p className="text-xs text-gray-400">
                {new Date(tx.attributes.created_at).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        );
      })}

      {/* See more button */}
      {visibleCount < data.transactions.length && (
        <div className="text-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + 10)}
            className="px-4 cursor-pointer py-2 text-sm font-medium text-white bg-gradient-to-l from-[#FF6600] to-[#FF0000] rounded-lg transition">
            See more
          </button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

interface Transaction {
  id: number;
  type: string;
  attributes: {
    amount: string;
    formatted_amount: string;
    signed_amount: string;
    description: string;
    type: string;
    created_at: string;
  };
  relationships?: {
    gift?: {
      attribute: {
        image_url: string;
        animation_url: string;
        name: string;
      };
    };
  };
}

function normalizeUrl(url: string) {
  return url.replace(/([^:]\/)\/+/g, "$1");
}

export default function TransactionsList() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (!token) return;

    const fetchTransactions = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get(
          "https://dev-api.ndloo.com/api/v1/user/transactions",
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log(
          "transac image url",
          res.data.data.transactions[0].relationships.gift.attribute.image_url
        );

        setTransactions(res.data.data.transactions || []);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          const axiosErr = err as AxiosError<{ message?: string }>;
          const msg =
            axiosErr.response?.data?.message ||
            `Error ${axiosErr.response?.status}: ${axiosErr.message}`;
          setError(msg);
        } else {
          setError("An unexpected error occurred");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [token]);

  if (!token)
    return <p className="text-center">Please log in to view transactions</p>;
  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  const visibleTransactions = transactions.slice(0, visibleCount);

  return (
    <div className="space-y-4">
      {visibleTransactions.map((tx) => {
        const gift = tx.relationships?.gift?.attribute;

        return (
          <div
            key={tx.id}
            className="flex items-center justify-between p-4 rounded-lg text-black">
            {/* Left side - Gift Icon + Name */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-100">
                {gift?.image_url ? (
                  <Image
                    src={gift.image_url}
                    alt={gift.name}
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                ) : (
                  <Image
                    src="/images/gownGift.svg"
                    alt="gift"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                )}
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
      {visibleCount < transactions.length && (
        <div className="text-center">
          <button
            onClick={() => setVisibleCount((prev) => prev + 10)}
            className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition">
            See more
          </button>
        </div>
      )}
    </div>
  );
}

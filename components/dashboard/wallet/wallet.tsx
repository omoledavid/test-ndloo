"use client";
import React, { useEffect } from "react";
import { useState } from "react";
import axios from "axios";
import {
  ArrowUpRight,
  ArrowDownRight,
  Gift,
  Shirt,
  Crown,
  Flower,
} from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
function WalletComponent() {
  const { user, token } = useAuthStore();

    const [loading, setLoading] = useState(false);
  console.log("User in WalletComponent:", user.attribute.coins);
  const recentGifts = [
    { id: 1, icon: Flower, name: "Flower", color: "bg-red-500" },
    { id: 2, icon: Crown, name: "wig", color: "bg-orange-500" },
    { id: 3, icon: Shirt, name: "shirt", color: "bg-red-500" },
    { id: 4, icon: Crown, name: "Crown", color: "bg-red-500" },
  ];

  const transactions = [
    {
      id: 1,
      type: "wig",
      amount: "$100",
      date: "10m ago",
      icon: Crown,
      color: "bg-red-500",
    },
    {
      id: 2,
      type: "Shirt",
      amount: "$100",
      date: "10 tokens",
      icon: Shirt,
      color: "bg-red-500",
    },
    {
      id: 3,
      type: "Cap",
      amount: "$100",
      date: "10 tokens",
      icon: Crown,
      color: "bg-red-500",
    },
  ];


  const fetchTransaction = async (token) => {
    setLoading(true);
    try {
      const res = await axios.get(
        "https://dev-api.ndloo.com/api/v1//user/transactions",
        {
          headers: { Authorization: `Bearer ${token})}` },
        }
      );

      console.log("Users API Response:", res.data);
      // setUsers(res.data);
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

useEffect(() => {
  if (token) {
    fetchTransaction(token);
  }
}, [token]);

  return (
    <div className="bg-black text-white min-h-screen  w-full mx-auto">
      {/* Header - Wallet Balance */}
      <div className="bg-red-700 rounded-b-3xl px-6 py-8">
        <div className="text-white/80 text-sm mb-1">Wallet balance</div>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold">
            {user.attribute ? user.attribute.coins : "zero"}
          </span>
          <span className="text-lg">tokens</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 px-6 py-6">
        <button className="flex items-center cursor-pointer gap-2 bg-red-600 hover:bg-red-700 transition-colors rounded-full px-4 py-2">
          <div className="bg-white/20 rounded-full p-1">
            <ArrowUpRight className="w-4 h-4" />
          </div>
          <span className="text-sm">Buy tokens</span>
        </button>

        <button className="flex items-center cursor-pointer gap-2 bg-red-600 hover:bg-red-700 transition-colors rounded-full px-4 py-2">
          <div className="bg-white/20 rounded-full p-1">
            <ArrowDownRight className="w-4 h-4" />
          </div>
          <span className="text-sm">Withdrawal</span>
        </button>
      </div>

      {/* Recent Gift Received */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-medium">Recent gift received</h3>
        </div>

        <div className="flex gap-4">
          {recentGifts.map((gift) => {
            const IconComponent = gift.icon;
            return (
              <div key={gift.id} className="flex flex-col items-center gap-2">
                <div
                  className={`${gift.color} rounded-full p-3 w-12 h-12 flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs text-white/60">{gift.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Transaction History */}
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white font-medium">Transaction history</h3>
          <button className="text-red-500 text-sm hover:text-red-400 transition-colors">
            See all
          </button>
        </div>

        <div className="space-y-3">
          {transactions.map((transaction) => {
            const IconComponent = transaction.icon;
            return (
              <div
                key={transaction.id}
                className="flex items-center gap-3 py-2">
                <div
                  className={`${transaction.color} rounded-full p-2 w-10 h-10 flex items-center justify-center flex-shrink-0`}>
                  <IconComponent className="w-5 h-5 text-white" />
                </div>

                <div className="flex-1">
                  <div className="text-white font-medium">
                    {transaction.type}
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-white font-medium">
                    {transaction.amount}
                  </div>
                  <div className="text-white/60 text-xs">
                    {transaction.date}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default WalletComponent;

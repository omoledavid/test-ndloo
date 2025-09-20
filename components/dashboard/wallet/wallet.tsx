"use client";
import Image from "next/image";
import {useEffect, useState } from "react";
import coinIcon from "@/public/icons/ndlooBits.svg";
import walletBg from "@/public/images/walletBg.svg";
import recieveMoney from "@/public/icons/money-recive.svg";
import sendMoney from "@/public/icons/money-send.svg";
import NdlooBitsModal from "./modal";
import { useUserProfile } from "@/hooks/useUserProfile";

interface BalanceCardProps {
  onWithdraw?: () => void;
}

function WalletBalanceCard({ onWithdraw }: BalanceCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { walletBalance, refetch, loading, error } = useUserProfile();

  const handleBuyTokens = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    refetch(); // 🔄 refresh balance after closing modal
  };

 useEffect(() => {
   // fetch balance on mount
   refetch();

   // auto-refresh every 30 seconds
   const interval = setInterval(() => {
     refetch();
   }, 30000);

   // cleanup
   return () => clearInterval(interval);
 }, [walletBalance]);

  return (
    <div className="relative w-full max-w-[95%] mx-auto rounded-xl overflow-hidden shadow-md">
      {/* Background Image */}
      <Image
        src={walletBg}
        alt="Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col gap-3 p-6 text-white">
        <h2 className="font-normal">Ndloo Bits Balance</h2>

        {/* Balance */}
        <div className="flex items-center gap-3 my-4">
          <Image src={coinIcon} alt="coin" width={60} height={60} />
          {loading ? (
            <div className="text-2xl font-semibold">Loading...</div>
          ) : error ? (
            <div className="text-red-400 text-sm">{error}</div>
          ) : (
            <div className="text-6xl font-semibold">{walletBalance}</div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-4 md:mt-0">
          <button
            onClick={handleBuyTokens}
            className="bg-white text-[#FF0000] font-semibold cursor-pointer p-2 hover:bg-gray-100 rounded-lg whitespace-nowrap flex items-center justify-center gap-2">
            <div className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] h-10 w-10 rounded-full">
              <Image src={recieveMoney} alt="buy tokens" className="w-full" />
            </div>
            Buy Tokens
          </button>

          <button
            onClick={onWithdraw}
            className="bg-transparent border border-white font-semibold cursor-pointer p-2 rounded-lg flex items-center justify-center gap-2">
            <div className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] h-10 w-10 rounded-full">
              <Image src={sendMoney} alt="withdraw" className="w-full" />
            </div>
            Withdraw
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && <NdlooBitsModal onClose={handleCloseModal} />}
    </div>
  );
}

export default WalletBalanceCard;

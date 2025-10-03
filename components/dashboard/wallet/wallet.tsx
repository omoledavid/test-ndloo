"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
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

  const handleBuyTokens = () => setIsModalOpen(true);

  const handleWithdraw = () => {
    if (onWithdraw) onWithdraw();
    refetch(); // ✅ refresh after withdraw
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    refetch(); // 🔄 refresh balance after closing modal
  };

  useEffect(() => {
    refetch();
  }, []);

  return (
    <div className="relative w-full  mx-auto rounded-xl overflow-hidden">
      {/* Background Image */}
      <Image
        src={walletBg}
        alt="Background"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay Content */}
      <div className="relative z-10 flex flex-col gap-2 p-4 text-white">
        <h2 className="text-sm font-medium">Ndloo Bits Balance</h2>

        {/* Balance */}
        <div className="flex items-center gap-2 my-2">
          <Image src={coinIcon} alt="coin" width={36} height={36} />
          {loading ? (
            <div className="text-lg font-semibold">Loading...</div>
          ) : error ? (
            <div className="text-red-400 text-xs">{error}</div>
          ) : (
            <div className="text-3xl font-bold">{walletBalance}</div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-2 mt-2">
          <button
            onClick={handleBuyTokens}
            className="bg-white text-[#FF0000] cursor-pointer text-xs font-semibold px-2 py-1 hover:bg-gray-100 rounded-md flex items-center gap-1">
            <div className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] h-7 w-7 rounded-full flex items-center justify-center">
              <Image
                src={recieveMoney}
                alt="buy tokens"
                width={14}
                height={14}
              />
            </div>
            Buy Tokens
          </button>

          <button
            onClick={onWithdraw}
            className="bg-transparent border border-white text-xs cursor-pointer font-semibold px-2 py-1 rounded-md flex items-center gap-1">
            <div className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] h-7 w-7 rounded-full flex items-center justify-center">
              <Image src={sendMoney} alt="withdraw" width={14} height={14} />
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

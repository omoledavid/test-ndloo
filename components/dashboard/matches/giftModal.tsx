"use client";

import { useGifts } from "@/hooks/useGifts";
import { useUserProfile } from "@/hooks/useUserProfile";
import Image from "next/image";
import toast from "react-hot-toast";
import iceCream from "@/public/icons/ice_cream.svg";

export default function GiftModal({
  otherUserId,
  onClose,
}: {
  otherUserId: number;
  onClose: () => void;
}) {
  const { gifts, loading, error, sendGift, sending } = useGifts();
  const { walletBalance, refetch: refetchUser } = useUserProfile();

  if (loading)
    return <p className="text-red-600 text-center">Loading gifts...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const handleSend = async (giftId: number) => {
    const success = await sendGift(otherUserId, giftId);
    if (success) {
      toast.success("Gift sent successfully");
      // Refresh wallet balance after sending
      refetchUser();
      onClose();
    } else {
      toast.error("Failed to send gift");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end bg-black/60 backdrop-blur-sm"
      onClick={onClose}>
      <div
        className="
          w-full max-w-md bg-[#000000D9] rounded-t-2xl p-4 flex flex-col max-h-[70vh]
          mb-[5rem]              /* push above MobileBottomNav */
          md:mb-0                /* no offset on desktop */
          safe-area-inset-bottom  /* extra for iOS/Android */
        "
        onClick={(e) => e.stopPropagation()} // prevent overlay close when clicking inside
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold text-lg">Gifts</h2>
          <span className="text-gray-200 text-sm">
            Wallet balance:{" "}
            <span className="text-white font-bold">${walletBalance}</span>
          </span>
        </div>

        {/* Gift grid */}
        <div className="grid grid-cols-4 gap-4 overflow-y-auto scrollbar-hide flex-1">
          {gifts.map((gift) => (
            <div
              key={gift.id}
              onClick={() => handleSend(gift.id)} // send immediately when clicked
              className={`flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer transition ${
                sending
                  ? "opacity-50 pointer-events-none"
                  : "hover:border-gray-600"
              } border border-transparent`}>
              <Image
                src={
                  gift.attribute.image_url?.replace(/([^:]\/)\/+/g, "$1") ||
                  iceCream
                }
                alt={gift.attribute.name}
                width={20}
                height={20}
                className="object-contain"
              />
              <p className="mt-1 text-xs text-gray-200">
                {gift.attribute.name}
              </p>
              <div className="flex items-center space-x-1 text-yellow-400 text-xs font-medium">
                <span>●</span>
                <span>${gift.attribute.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

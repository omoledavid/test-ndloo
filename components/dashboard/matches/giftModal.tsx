"use client";

import { useGifts } from "@/hooks/useGifts";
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
  const {
    gifts,
    loading,
    error,
    selectedGiftId,
    selectGift,
    sendGift,
    sending,
  } = useGifts();

  if (loading) return <p>Loading gifts...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  const handleSend = async () => {
    const success = await sendGift(otherUserId);
    if (success) {
      toast.success("Gift sent successfully");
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
          w-full max-w-md bg-[#1E1E1E] rounded-t-2xl p-4 flex flex-col max-h-[90vh]
          mb-[5rem]              /* ✅ push above MobileBottomNav */
          md:mb-0                /* ✅ no offset on desktop */
          safe-area-inset-bottom  /* ✅ extra for iOS/Android */
        "
        onClick={(e) => e.stopPropagation()} // ✅ prevent overlay close when clicking inside
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white font-semibold text-lg">Gifts</h2>
          <span className="text-gray-200 text-sm">
            Wallet balance: <span className="text-white font-bold">${10}</span>
          </span>
        </div>

        {/* Gift grid */}
        <div className="grid grid-cols-4 gap-4 overflow-y-auto scrollbar-hide flex-1">
          {gifts.map((gift) => (
            <div
              key={gift.id}
              onClick={() => selectGift(gift.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-lg cursor-pointer transition ${
                selectedGiftId === gift.id
                  ? "bg-gradient-to-br from-pink-500/40 to-orange-500/40 border border-pink-500"
                  : "bg-black/40 border border-transparent hover:border-gray-600"
              }`}>
              <Image
                src={gift.attribute.image_url.replace(/([^:]\/)\/+/g, "$1") ||iceCream }
                alt={gift.attribute.name}
                width={48}
                height={48}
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

        {/* Action button */}
        <button
          onClick={handleSend}
          disabled={!selectedGiftId || sending}
          className="mt-4 bg-gradient-to-r from-red-500 to-orange-500 text-white py-2 rounded-lg font-semibold disabled:opacity-50">
          {sending ? "Sending..." : "Send Gift"}
        </button>
      </div>
    </div>
  );
}

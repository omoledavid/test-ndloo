"use client";
import Image from "next/image";
import { useGiftsStore } from "@/store/useGiftsStore";
import { useEffect } from "react";
import gown from "@/public/images/gownGift.svg";

function GiftsList() {
  const { gifts, fetchGifts, loading, error } = useGiftsStore();

  useEffect(() => {
    fetchGifts();
  }, [fetchGifts]);

  if (loading) return <p>Loading Gifts...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="w-full max-w-[95%] my-6 mx-auto">
      <h2 className="text-black font-semibold mb-4">Recent gifts received</h2>

      {/* --- Mobile: only first 4 gifts --- */}
      <div className="grid grid-cols-4 gap-4 sm:hidden">
        {gifts.slice(0, 4).map((gift) => (
          <div key={gift.id} className="flex flex-col items-center text-center">
            <div className="bg-[#FFCCCC] flex items-center justify-center h-16 w-16 rounded-full">
              <Image
                // src={gift.attribute.image_url}
                src={gown}
                alt={gift.attribute.name}
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <p className="mt-2 text-black text-sm font-medium truncate w-full">
              {gift.attribute.name}
            </p>
          </div>
        ))}
      </div>

      {/* --- Desktop: show all gifts --- */}
      <div className="hidden sm:grid grid-cols-6 lg:grid-cols-8 gap-4">
        {gifts.slice(0, 10).map((gift) => (
          <div key={gift.id} className="flex flex-col items-center text-center">
            <div className="bg-[#FFCCCC] flex items-center justify-center h-16 w-16 rounded-full">
              <Image
                // src={gift.attribute.image_url}
                src={gown}
                alt={gift.attribute.name}
                width={40}
                height={40}
                className="object-contain"
              />
            </div>
            <p className="mt-2 text-black text-sm font-medium truncate w-full">
              {gift.attribute.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GiftsList;

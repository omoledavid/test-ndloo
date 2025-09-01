"use client";
import Image from "next/image";
import { useGiftsStore } from "@/store/useGiftsStore";
import { useEffect } from "react";
import gown from "@/public/images/gownGift.svg";
// import flower from "@/public/images/flowerGift.svg";

function GiftsList() {
  const { gifts, fetchGifts, loading, error } = useGiftsStore();

  useEffect(() => {
    fetchGifts();
  }, [fetchGifts]);

  console.log("gifts", gifts);

  if (loading) return <p>Loading Gifts...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  return (
    <div className="">
      <h2 className="text-black font-semibold">Recent gift recieved</h2>
      <div className="grid grid-cols-4 gap-2">
        {gifts.slice(0, 4).map(
          (
            gift // 👈 limit to first 6 gifts
          ) => (
            <div key={gift.id} className="p-4 flex flex-col items-center">
              <div className="bg-[#FFCCCC] flex items-center justify-center h-14 w-14 rounded-full ">
                <Image
                  // src={gift.attribute.image_url}
                  src={gown}
                  alt={gift.attribute.name}
                  className=" object-cover"
                />
              </div>
              <p className="mt-2 text-black text-sm font-medium">
                {gift.attribute.name}
              </p>
              {/* <span className="text-xs text-gray-500">
                {gift.attribute.formatted_price}
              </span> */}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default GiftsList;

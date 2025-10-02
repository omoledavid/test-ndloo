"use client";

import { useLiveStreamGifts } from "@/hooks";
import { useAuthStore } from "@/store/useAuthStore";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { Spinner } from "../common";
import { Circle } from "../icons";
import Image from "next/image";
import PageLoader from "../common/PageLoader";

export default function StreamGifts({ streamId }: { streamId: number }) {
  const { getGifts, gifts, loading, sending, sendGift } = useLiveStreamGifts();
  const { user } = useAuthStore();

  useEffect(() => {
    getGifts();
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div>
      <div className="flex flex-row justify-between">
        <h4 className="text-white font-bold">Gifts</h4>
        <h6 className="text-[#FFFFFF94] text-xs font-medium">
          Balance:{" "}
          <span className="text-white"> {user?.attribute?.coins} bits</span>
        </h6>
      </div>
      <div className="flex flex-row flex-wrap gap-12 py-7">
        {gifts.map((gift, key) => {
          return (
            <button
              onClick={() => sendGift(gift, streamId)}
              type="button"
              key={key}
              className="cursor-pointer mb-12"
            >
              {sending === gift.id ? (
                <Spinner colored={false} />
              ) : (
                <div className="flex flex-col gap-2 justify-center items-center">
                  <div className="inline-flex gap-0.5 items-center">
                    <Circle />{" "}
                    <span className="text-[8px] text-white">
                      {gift.attribute.price}
                    </span>
                  </div>
                  <Image
                    src={gift.attribute.image_url}
                    height={30}
                    width={30}
                    className="h-[30px] w-[30px]"
                    alt="gift image"
                  />
                  <span className="text-white text-[8px] font-medium text-center">
                    {gift.attribute.name}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

import { useLiveStreamGifts } from "@/hooks";
import { Circle, GiftBold } from "../icons";
import { useMemo } from "react";
import { Spinner } from "../common";
import Image from "next/image";

interface GoalRowProps {
  onPopupOpen: () => void;
  streamId: number | string;
}

export default function GiftRow(props: GoalRowProps) {
  const { streamId, onPopupOpen } = props;
  const { gifts, sending, sendGift } = useLiveStreamGifts();

  const popularGifts = useMemo(() => {
    return gifts
      .slice()
      .sort(() => 0.5 - Math.random())
      .slice(0, 4);
  }, [gifts]);

  return (
    <div className="flex flex-row justify-between items-center">
      <div className="flex flex-row items-center gap-5">
        {popularGifts.map((gift, key) => {
          return (
            <button
              type="button"
              className="cursor-pointer"
              key={key}
              onClick={() => sendGift(gift, streamId as number)}
            >
              {sending === gift.id ? (
                <Spinner colored={false} />
              ) : (
                <div className="flex flex-col gap-2 justify-center items-center">
                  <div className="inline-flex gap-0.5 items-center">
                    <Circle />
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
      <button
        className="w-9 h-9 rounded-full cursor-pointer bg-[#0022FF] flex justify-center items-center hover:opacity-90"
        onClick={onPopupOpen}
      >
        <GiftBold />
      </button>
    </div>
  );
}

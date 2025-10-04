"use client";

import PageLoader from "@/components/common/PageLoader";
import Image from "next/image";
import {
  GiftPopup,
  GiftRow,
  GoalProgress,
  LiveStreamInput,
  StreamComments,
  StreamGifts,
  StreamHeader,
} from "@/components/livestream";
import { useCall, useLiveStream, useLiveStreamGifts, useSocket } from "@/hooks";
import { useLiveStreamGiftStore, useLiveStreamStore } from "@/store";
import { useAuthStore } from "@/store/useAuthStore";
import { generateRandomId } from "@/utils/livestream";
import { LivestreamPlayer } from "@stream-io/video-react-sdk";
import { use, useEffect, useState } from "react";
import { GiftBold } from "@/components/icons";

export default function ViewStreamPage({
  params,
}: {
  params: Promise<{ id: string | number }>;
}) {
  const [popupOpen, setPopupOpen] = useState(false);
  const { user } = useAuthStore();
  const { id } = use(params);
  const { joinCall } = useCall();
  const { emit } = useSocket();
  const { loading, currentStream, comments, getStreamInfo, getStreamComments } =
    useLiveStream();
  const { setGiftImage } = useLiveStreamStore();

  const giftImage = useLiveStreamStore((s) => s.giftImage);

  const [showGift, setShowGift] = useState(false);

  useEffect(() => {
    if (giftImage) {
      setShowGift(true);
      const timer = setTimeout(() => {
        setShowGift(false);
        setGiftImage(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [giftImage]);

  const callId = `${process.env.NEXT_PUBLIC_APP_ENV}-${id.toString()}`;

  useEffect(() => {
    const prepareStream = async () => {
      await getStreamInfo(Number(id));
      await getStreamComments(id as number);
      const call = await joinCall(callId, false, false);
      await call?.camera.disable();
      await call?.microphone.disable();

      emit("stream comment", {
        id: generateRandomId(),
        streamId: id,
        type: "comment",
        content: "joined livestream",
        username: user?.attribute?.firstname,
      });
    };

    prepareStream();
  }, []);

  useEffect(() => {}, [comments]);

  if (loading || !currentStream) {
    return <PageLoader />;
  }

  return (
    <div className="fixed inset-0 grid grid-cols-12 w-screen h-screen">
      {/* Left column */}
      <div className="col-span-3 lg:flex flex-col justify-between lg:bg-[#330000] lg:relative fixed inset-0 z-20 lg:z-auto flex">
        <div className="absolute top-0 w-full">
          <StreamHeader
            streamer={currentStream.relationships.user}
            startTime={new Date(currentStream.attribute.created_at)}
          />
        </div>
        <div className="absolute bottom-0 w-full flex flex-col gap-6 px-2.5 py-5">
          <StreamComments comments={comments} />
          <div className="flex flex-row gap-3.5 items-center">
            <GoalProgress currentStream={currentStream} />
            <button
              className="w-9 h-9 rounded-full lg:hidden flex cursor-pointer bg-[#0022FF]  justify-center items-center hover:opacity-90"
              onClick={() => setPopupOpen(true)}
            >
              <GiftBold />
            </button>
          </div>

          {/* <div className="lg:hidden">
            <GiftRow streamId={id} onPopupOpen={() => setPopupOpen(true)} />
          </div> */}
          <LiveStreamInput streamId={id as number} />
        </div>
      </div>

      {/* Center column */}
      <div className="lg:col-span-6 col-span-12 bg-gray-800">
        <LivestreamPlayer
          layoutProps={{
            showSpeakerName: false,
            mirrorLocalParticipantVideo: true,
            showDuration: false,
            showLiveBadge: false,
            showParticipantCount: false,
          }}
          joinBehavior="live"
          callType="livestream"
          callId={callId}
        />
        {popupOpen && (
          <GiftPopup
            onClose={() => setPopupOpen(!popupOpen)}
            streamId={id as number}
          />
        )}
        {showGift && giftImage && (
          <div
            className="fixed bottom-0 left-1/2 pointer-events-none z-50 animate-gift-float"
            aria-hidden
          >
            <div className="transform -translate-x-1/2">
              <Image
                src={giftImage}
                alt="Gift"
                width={140}
                height={140}
                className="w-[140px] h-[140px] object-contain"
                priority
              />
            </div>
          </div>
        )}
      </div>

      {/* Right column */}
      <div className="col-span-3 bg-[#330000] hidden lg:block px-7 pt-[10%]">
        <StreamGifts streamId={id as number} />
      </div>
    </div>
  );
}

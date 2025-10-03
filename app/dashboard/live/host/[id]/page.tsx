"use client";

import PageLoader from "@/components/common/PageLoader";
import {
  GoalProgress,
  LiveStreamInput,
  StreamComments,
  StreamControls,
  StreamHeader,
} from "@/components/livestream";
import { useCall, useLiveStream } from "@/hooks";
import { LivestreamPlayer } from "@stream-io/video-react-sdk";
import { useEffect, useState, use } from "react";
import Image from "next/image";

export default function HostStreamPage({
  params,
}: {
  params: Promise<{ id: string | number }>;
}) {
  const { id } = use(params);

  const { joinCall } = useCall();
  const { loading, currentStream, comments, getStreamInfo, getStreamComments } =
    useLiveStream();

  const callId = `${process.env.NEXT_PUBLIC_APP_ENV}-${id.toString()}`;

  const [giftImage, setGiftImage] = useState<string | null>(null);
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

  useEffect(() => {
    const prepareStream = async () => {
      await getStreamInfo(Number(id));
      await getStreamComments(id as number);
      await joinCall(callId, true, true);
    };

    prepareStream();
  }, []);

  useEffect(() => {}, [comments]);

  if (loading || !currentStream) {
    return <PageLoader />;
  }

  return (
    <div className="fixed inset-0 z-40 grid grid-cols-12 w-screen h-screen">
      {/* Left column */}
      <div className="col-span-3 lg:flex flex-col justify-between bg-[#330000] hidden">
        <StreamHeader
          streamer={currentStream.relationships.user}
          startTime={new Date(currentStream.attribute.created_at)}
        />
        <div className="flex flex-col gap-6 px-2.5 py-5">
          <StreamComments comments={comments} />
          <GoalProgress currentStream={currentStream} />
          <LiveStreamInput streamId={id as number} />
        </div>
      </div>

      {/* Center column */}
      <div className="lg:col-span-9 col-span-12 bg-gray-800 relative">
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
        <StreamControls />
      </div>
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
  );
}

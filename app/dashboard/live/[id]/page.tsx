"use client";

import PageLoader from "@/components/common/PageLoader";
import {
  GoalProgress,
  LiveStreamInput,
  StreamComments,
  StreamGifts,
  StreamHeader,
} from "@/components/livestream";
import { useCall, useLiveStream, useSocket } from "@/hooks";
import { useAuthStore } from "@/store/useAuthStore";
import { generateRandomId } from "@/utils/livestream";
import { LivestreamPlayer } from "@stream-io/video-react-sdk";
import { useEffect, use } from "react";

export default function ViewStreamPage({
  params,
}: {
  params: Promise<{ id: string | number }>;
}) {
  const { user } = useAuthStore();
  const { id } = use(params);

  const { joinCall } = useCall();
  const { emit } = useSocket();
  const { loading, currentStream, comments, getStreamInfo, getStreamComments } =
    useLiveStream();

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
      </div>

      {/* Right column */}
      <div className="col-span-3 bg-[#330000] hidden lg:block px-7 pt-[10%]">
        <StreamGifts streamId={id as number} />
      </div>
    </div>
  );
}

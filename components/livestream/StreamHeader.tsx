"use client";

import { User } from "@/types/User";
import Image from "next/image";
import { ChevronLeft, Clock, Eye } from "../icons";
import { useRouter } from "next/navigation";
import { useCallStateHooks } from "@stream-io/video-react-sdk";
import { useEffect, useState } from "react";
import { formatTimeDifference } from "@/utils/livestream";

interface StreamHeaderProps {
  streamer: User;
  startTime: Date;
}

export default function StreamHeader({
  streamer,
  startTime,
}: StreamHeaderProps) {
  const [elapsedTime, setElapsedTime] = useState("");
  const router = useRouter();

  const { useParticipantCount } = useCallStateHooks();
  const participantCount = useParticipantCount();

  useEffect(() => {
    const updateElapsedTime = () => {
      if (startTime) {
        const timeDifference = formatTimeDifference(startTime);
        setElapsedTime(timeDifference);
      }
    };

    updateElapsedTime();

    const intervalId = setInterval(updateElapsedTime, 1000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="flex flex-row justify-between py-9 px-3 items-center bg-transparent">
      <div className="flex flex-row gap-4 items-center">
        <button
          className="cursor-pointer"
          onClick={() => router.replace("/dashboard/live")}
        >
          <ChevronLeft />
        </button>
        <Image
          alt="avatar"
          src={streamer?.attribute.profile_image as string}
          height={36}
          width={36}
          className="w-9 h-9 rounded-full"
        />
        <div>
          <h4 className="text-white font-semibold text-sm">
            {streamer.attribute.firstname} {streamer.attribute.lastname}
          </h4>
          <div className="inline-flex gap-1 items-center">
            <Clock />
            <span className="text-white text-xs font-light">
              Live for {elapsedTime}
            </span>
          </div>
        </div>
      </div>
      <button className="bg-gradient-to-r inline-flex items-center gap-1 from-[#FF6600] to-[#FF0000] rounded-md px-3 py-1">
        <span className="text-white text-xs">{participantCount}</span>
        <Eye />
      </button>
    </div>
  );
}

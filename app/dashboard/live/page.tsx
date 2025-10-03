"use client";

import PageLoader from "@/components/common/PageLoader";
import EmptyState from "@/components/dashboard/EmptyState";
import { Eye, VideoPlay } from "@/components/icons";
import { GoLiveForm } from "@/components/livestream";
import useLiveStream from "@/hooks/useLiveStream";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";

export default function LiveStreamsPage() {
  const { loading, livestreams, getStreams } = useLiveStream();

  useEffect(() => {
    getStreams(livestreams.length === 0);
  }, []);

  if (loading) {
    return <PageLoader />;
  }

  return (
    <>
      {livestreams.length === 0 && (
        <EmptyState message="No livestreams currently ongoing" />
      )}
      <div className="flex flex-wrap gap-5 mt-24 justify-evenly lg:justify-start">
        {livestreams.length > 0 &&
          livestreams.map((stream, key) => {
            return (
              <Link
                href={`/dashboard/live/${stream.id}`}
                className="cursor-pointer"
                key={key}
              >
                <div
                  style={{
                    backgroundImage: `url(${stream.relationships.user.attribute.profile_image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  className="w-40 h-44 rounded-lg flex flex-col justify-between py-2.5 px-2"
                >
                  <div className="inline-flex gap-0.5 items-center bg-gradient-to-r from-[#FF6600] to-[#FF0000] w-fit rounded-sm px-1 py-[1px]">
                    <span className="text-[8px] text-white font-medium">
                      Live
                    </span>
                    <Eye />
                  </div>
                  <div className="inline-flex flex-row gap-1.5 items-center">
                    <Image
                      src={
                        stream.relationships.user.relationships?.images[0]
                          .attributes.path as string
                      }
                      width={25}
                      height={25}
                      className="rounded-full h-6 w-6"
                      alt="user avatar"
                    />
                    <h6 className="text-white text-xs font-semibold">
                      {stream.relationships.user.attribute.firstname}{" "}
                      {stream.relationships.user.attribute.lastname}
                    </h6>
                  </div>
                </div>
              </Link>
            );
          })}

        <GoLiveForm />

        {/* Create Stream Button */}
        <Link
          href="/dashboard/live?goLive=true"
          className="bg-gradient-to-r fixed bottom-12 right-12 h-fit from-[#FF6600] to-[#FF0000] inline-flex gap-2.5 py-2.5 px-3.5 rounded-xl hover:opac"
        >
          <h6>Go Live</h6>
          <VideoPlay />
        </Link>
      </div>
    </>
  );
}

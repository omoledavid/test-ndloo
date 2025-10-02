"use client";

import React from "react";
import Image, { StaticImageData } from "next/image";
import { MapPin } from "lucide-react";
import { useReaction } from "@/hooks/useReaction";
import heart from "@/public/icons/heartActive.svg";

interface MyCircleCardProps {
  image: string | StaticImageData;
  name: string;
  age: number | string;
  userId: number;
  activeTab: string;
  timeAgo?: string;
  distance?: string;
  description?: string;
  tags?: string[];
  isOnline?: boolean;
  className?: string;
}

function MyCircleCard({
  image,
  name,
  age,
  userId,
  activeTab,
  timeAgo = "3 days ago",
  distance = "51 kilometers away from you",
  description = "Hello I'm a playful young girl...",
  tags = ["18-25", "Videos", "Photos"],
  isOnline = true,
  className = "",
}: MyCircleCardProps) {
  const displayedInterests = tags?.slice(0, 3) || [];
  const { reactToUser, loading } = useReaction();

  const handleAction = async () => {
    if (activeTab === "whoLikesMe" || activeTab === "matches") {
      await reactToUser(userId, "like");
    } else if (activeTab === "myLikes") {
      await reactToUser(userId, "dislike");
    } else if (activeTab === "blockedUsers") {
      await reactToUser(userId, "block");
    }
  };

  const renderActionButton = () => {
    if (activeTab === "blockedUsers") {
      return (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleAction();
          }}
          disabled={loading}
          className="absolute top-3 right-3 z-10 bg-red-500 text-white px-3 py-1 rounded-md text-xs md:text-sm shadow-md hover:bg-red-600 transition">
          Unblock
        </button>
      );
    }

    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleAction();
        }}
        disabled={loading}
        className="absolute top-3 right-3 z-10 p-3 md:p-4 cursor-pointer rounded-full transition"
        aria-label={activeTab === "myLikes" ? "Unlike user" : "Like user"}>
        <Image src={heart} alt="like" className="w-6 h-6 md:w-8 md:h-8" />
      </button>
    );
  };

  return (
    <div
      className={`relative w-full bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer 
      h-full min-h-[320px] md:max-h-[420px] flex flex-col ${className}`}>
      {/* Time indicator */}
      <div className="absolute top-3 left-3 z-10 text-white text-xs md:text-sm px-2 py-1 rounded bg-black/40 flex items-center gap-1">
        {isOnline && <div className="w-2 h-2 bg-green-500 rounded-full"></div>}
        {timeAgo}
      </div>

      {/* Action button */}
      {renderActionButton()}

      {/* Image */}
      <div className="relative flex-1  md:h-full h-72 sm:h-80 ">
        <Image
          src={image}
          alt={`${name}'s profile`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5 text-white">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg md:text-xl font-semibold truncate">
              {name}, {age}
            </h3>
          </div>
          <p className="text-xs md:text-sm text-gray-300 flex items-center gap-1 mb-2">
            <MapPin size={14} /> {distance}
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {displayedInterests.map((tag, index) => (
              <span
                key={index}
                className="border border-white/70 text-white text-xs md:text-sm px-2 py-0.5 rounded-md">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-xs md:text-sm text-gray-200 line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MyCircleCard;

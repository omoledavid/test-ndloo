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
  activeTab: string; // 👈 new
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
          className="absolute top-3 right-3 z-10 bg-red-500 text-white px-3 py-1 rounded-md text-sm">
          Unblock
        </button>
      );
    }

    // Default: show heart button
    return (
      <button
        onClick={(e) => {
          e.stopPropagation();
          handleAction();
        }}
        disabled={loading}
        className="absolute top-3 right-3 z-10 p-6 rounded-full transition-colors"
        aria-label={activeTab === "myLikes" ? "Unlike user" : "Like user"}>
        <Image src={heart} alt="like" className="w-8 h-8" />
      </button>
    );
  };

  return (
    <div
      className={`relative w-full max-w-sm mx-auto bg-white rounded-xl shadow-lg cursor-pointer overflow-hidden ${className}`}>
      {/* Time indicator */}
      <div className="absolute top-3 left-3 z-10 text-white text-lg px-2 py-1 rounded flex items-center gap-1">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        {timeAgo}
      </div>

      {/* Action button (like / unlike / unblock) */}
      {renderActionButton()}

      {/* Main image */}
      <div className="relative h-72 sm:h-80 md:h-96">
        <Image
          src={image}
          alt={`${name}'s profile`}
          width={400}
          height={600}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            {isOnline && (
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            )}
            <h3 className="text-xl font-semibold">
              {name} {age}
            </h3>
          </div>
          <p className="text-sm text-gray-300 flex gap-2 mb-2">
            <MapPin /> {distance}
          </p>
          <div className="flex gap-2 mb-3">
            {displayedInterests.map((tag, index) => (
              <span
                key={index}
                className="border-2 border-white text-white text-xs px-3 py-1 rounded-md">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-sm text-gray-200 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default MyCircleCard;

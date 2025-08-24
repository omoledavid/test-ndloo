"use client";
import React, { useEffect } from "react";
import { MapPin } from "lucide-react";
import Image from "next/image";
import gifty from "@/public/icons/gifty.svg";
import instantMessaging from "@/public/icons/instant-message.svg";
import like from "@/public/icons/like.svg";
import next from "@/public/icons/next.svg";
import { useMatchesStore } from "@/store/useMatchesStore";
import { getRandomItem, calculateAge } from "@/lib/utils";

export default function ProfileCard() {
  const { matches, fetchMatches, loading, error } = useMatchesStore();
  // let randomMatch = getRandomItem(matches);
  const [randomMatch, setRandomMatch] = React.useState(getRandomItem(matches));

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  const profileImage =
    randomMatch?.item?.attribute?.profile_image || "/images/match-profile.svg";

  console.log("Matches:", matches);
  console.log(
    "Random Match profile picture:",
    randomMatch.item.attribute.profile_image
  );

  return (
    <div
      className="
        w-full h-screen md:h-auto
        md:rounded-md shadow-xl
        bg-cover bg-center
        flex flex-col justify-between
        md:max-w-sm md:flex-1
      "
      style={{ backgroundImage: `url(${profileImage})` }}>
      {/* Main Image */}
      <div className="relative flex-1">
        {/* Action buttons on the right */}
        <div className="absolute right-4 top-2/2 -translate-y-1/2 space-y-4">
          <button className="w-12 h-12 cursor-pointer rounded-full flex items-center justify-center shadow-md hover:scale-105 transition">
            <Image src={gifty} alt="Gifty" className="w-12 h-12" />
          </button>
          <button className="w-12 h-12 cursor-pointer rounded-full flex items-center justify-center shadow-md hover:scale-105 transition">
            <Image
              src={instantMessaging}
              alt="instant messaging"
              className="w-12 h-12"
            />
          </button>
          <button className="w-12 h-12 cursor-pointer rounded-full flex items-center justify-center shadow-md hover:scale-105 transition">
            <Image src={like} alt="like" className="w-12 h-12" />
          </button>
          <button className="w-12 h-12 cursor-pointer rounded-full flex items-center justify-center shadow-md hover:scale-105 transition">
            <Image
              src={next}
              onClick={() => {
                setRandomMatch(getRandomItem(matches));
                console.log("Next Match:", randomMatch);
              }}
              alt="next"
              className="w-12 h-12"
            />
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-6 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
        <button className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white px-4 py-2 rounded-[4px] cursor-pointer text-sm mb-4">
          she likes you
        </button>

        <div className="flex items-center space-x-2 mb-2 text-white">
          {randomMatch && randomMatch.item.attribute.is_online ? (
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          ) : (
            <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
          )}
          <h2 className="text-2xl font-bold">
            {randomMatch
              ? `${randomMatch.item.attribute.firstname} ${randomMatch.item.attribute.lastname}`
              : "Loading..."}
          </h2>
          <span className="text-2xl font-light">
            {randomMatch ? calculateAge(randomMatch.item.attribute.dob) : ""}
          </span>
        </div>

        <div className="flex items-center text-white mb-6">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">Uyo, Akwa Ibom</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {randomMatch?.item?.attribute?.interests
            ?.split(",") // assuming interests is a comma-separated string
            .slice(0, 3) // take first 3
            .map((interest, index) => (
              <span
                key={index}
                className="px-4 py-2 border border-white text-white text-sm rounded-xl">
                {interest}
              </span>
            ))}
        </div>
      </div>
    </div>
  );
}

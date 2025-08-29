"use client";
import React, { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import Image from "next/image";
import gifty from "@/public/icons/gifty.svg";
import instantMessaging from "@/public/icons/instant-message.svg";
import like from "@/public/icons/like.svg";
import next from "@/public/icons/next.svg";
import { useMatchesStore } from "@/store/useMatchesStore";
import { getRandomItem, calculateAge } from "@/lib/utils";

export default function ProfileCard() {
  const { matches, fetchMatches } = useMatchesStore();

  interface Match {
    id: number;
    attribute: {
      firstname: string;
      lastname: string;
      dob: string;
      is_online: boolean;
      profile_image: string | null;
      interests: string | null;
    };
  }
  const [randomMatch, setRandomMatch] = useState<{
    index: number;
    item: Match;
  } | null>(matches.length > 0 ? getRandomItem(matches) : null);

  useEffect(() => {
    fetchMatches();
  }, [fetchMatches]);

  // update randomMatch when matches are loaded
  useEffect(() => {
    if (matches.length > 0) {
      setRandomMatch(getRandomItem(matches));
    }
  }, [matches]);

  if (!randomMatch) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-white">
        No matches found
      </div>
    );
  }

  const profileImage =
    randomMatch.item.attribute.profile_image || "/images/match-profile.svg";

  return (
    <div
      className="
        w-full h-screen md:h-[85vh]
        md:rounded-md shadow-xl
        bg-cover bg-center
        flex flex-col justify-between
        md:max-w-2xl md:flex-1 
      "
      style={{ backgroundImage: `url(${profileImage})` }}>
      {/* Main Image */}

      <div className="relative flex-1">
        {/* Action buttons on the right */}

        <div className="absolute right-6 bottom-0 md:top-11/12 space-y-4">
          {[gifty, instantMessaging, like].map((icon, idx) => (
            <button
              key={idx}
              className="w-12 h-12 cursor-pointer rounded-full flex items-center justify-center shadow-md hover:scale-105 transition">
              <Image src={icon} alt="action" className="w-12 h-12" />
            </button>
          ))}
          <button
            className="w-12 h-12 cursor-pointer rounded-full flex items-center justify-center shadow-md hover:scale-105 transition"
            onClick={() => setRandomMatch(getRandomItem(matches))

            }>
            <Image src={next} alt="next" className="w-12 h-12" />
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-6 bg-gradient-to-t from-black/70 via-black/40 to-transparent">
        <button className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white px-4 py-2 rounded-[4px] cursor-pointer text-sm mb-4">
          she likes you
        </button>

        <div className="flex items-center space-x-2 mb-2 text-white">
          <div
            className={`w-3 h-3 rounded-full ${
              randomMatch.item.attribute.is_online
                ? "bg-green-500"
                : "bg-gray-500"
            }`}
          />
          <h2 className="text-2xl font-bold">
            {randomMatch.item.attribute.firstname}{" "}
            {randomMatch.item.attribute.lastname}
          </h2>
          <span className="text-2xl font-light">
            {calculateAge(randomMatch.item.attribute.dob)}
          </span>
        </div>

        <div className="flex items-center text-white mb-6">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">Uyo, Akwa Ibom</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {randomMatch.item.attribute.interests
            ?.split(",")
            .slice(0, 3)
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

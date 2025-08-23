import React from "react";
import { MapPin } from "lucide-react";
import Image from "next/image";
import gifty from "@/public/icons/gifty.svg";
import instantMessaging from "@/public/icons/instant-message.svg";
import like from "@/public/icons/like.svg";
import next from "@/public/icons/next.svg";

export default function ProfileCard() {
  return (
    <div
      className="
        w-full h-screen md:h-auto
         md:rounded-md shadow-xl
        bg-[url('/images/match-profile.svg')] bg-cover bg-center
        flex flex-col justify-between
        md:max-w-md md:flex-1
      ">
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
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <h2 className="text-2xl font-bold">Virtue Andrew</h2>
          <span className="text-2xl font-light">23</span>
        </div>

        <div className="flex items-center text-white mb-6">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">Uyo, Akwa Ibom</span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span className="px-4 py-2 border border-white text-white text-sm rounded-xl">
            Dogs
          </span>
          <span className="px-4 py-2 border border-white text-white text-sm rounded-xl">
            Hockey
          </span>
          <span className="px-4 py-2 border border-white text-white text-sm rounded-xl">
            Tech
          </span>
        </div>
      </div>
    </div>
  );
}

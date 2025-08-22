import React from "react";
import { Heart, MessageCircle, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import gifty from "@/public/icons/gifty.svg";
import instantMessaging from "@/public/icons/instant-message.svg";
import like from "@/public/icons/like.svg";
import next from "@/public/icons/next.svg";
import matches from "@/public/images/match-profile.svg";
export default function ProfileCard() {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-md overflow-hidden shadow-xl bg-[url('/images/match-profile.svg')] bg-no-repeat bg-center ">
      {/* Main Image */}
      <div className="relative h-70">
        {/* Action buttons on the right */}
        <div className="absolute right-4 top-[100%] transform -translate-y-1/2 space-y-3">
          <button className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-colors">
            <Image src={gifty} alt="Gifty" className="w-10 h-10" />
          </button>
          <button className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-colors">
            <Image
              src={instantMessaging}
              alt="instant messaging"
              className="w-10 h-10"
            />
          </button>
          <button className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-colors">
            <Image src={like} alt="like" className="w-10 h-10" />
          </button>
          <button className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer transition-colors">
            <Image src={next} alt="next" className="w-10 h-10" />
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-6">
        <button className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white px-4 py-2 rounded-[4px] cursor-pointer text-sm mb-4">
          she likes you
        </button>

        <div className="flex items-center space-x-2 mb-2 text-white">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <h2 className="text-2xl font-bold ">Virtue Andrew</h2>
          <span className="text-2xl font-light ">23</span>
        </div>

        <div className="flex items-center text-white mb-6">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">Uyo, Akwa Ibom</span>
        </div>

        {/* Tags */}
        <div className="flex space-x-3">
          <span className="px-4 py-2 border-white border-2  text-white text-sm rounded-xl">
            Dogs
          </span>
          <span className="px-4 py-2 border-white border-2  text-white text-sm rounded-xl">
            Hockey
          </span>
          <span className="px-4 py-2 border-white border-2  text-white text-sm rounded-xl">
            Tech
          </span>
        </div>
      </div>
    </div>
  );
}

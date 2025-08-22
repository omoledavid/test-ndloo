"use client";
import { useState } from "react";
import { Heart, Info } from "lucide-react";
import Image from "next/image";
function MatchProfileDetails() {
  const [activeTab, setActiveTab] = useState("Appearance");

  const tabs = [
    "Appearance",
    "General",
    "Personality",
    "Life style",
    "Favorites",
  ];

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl overflow-hidden shadow-lg">
      {/* Profile Image Section */}
      <div className="relative">
        <Image
          src="/images/profileDetail.svg"
          alt="Profile"
          width={500}
          height={500}
          className="w-full h-64 object-cover"
        />
        {/* Top Right Icons */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button className="cursor-pointer rounded-full">
            <Image
              src="/icons/heart-color.svg"
              alt="like"
              width={30}
              height={30}
            />
          </button>
          <button className="cursor-pointer rounded-full">
            <Image src="/icons/report.svg" alt="like" width={30} height={30} />
          </button>
        </div>
        {/* Image Thumbnails */}
        <div className="absolute bottom-3 left-[30%] flex gap-2">
          {[1, 2, 3].map((_, idx) => (
            <Image
              width={40}
              height={40}
              key={idx}
              src="/images/profileDetail.svg"
              alt="thumb"
              className="w-10 h-10 object-cover cursor-pointer rounded-md border-2 border-white"
            />
          ))}
          <div className=" flex items-center bg-white  relative px-10  justify-center text-black cursor-pointer bg-[url('/images/profileDetail.svg')] bg-cover bg-no-repeat rounded-md shadow text-xs font-medium">
            <button className="text-[#520618] absolute bg-white px-2 py-2 rounded-md cursor-pointer ">
              See all
            </button>
          </div>
        </div>
      </div>

      {/* Details Section */}
      <div className="p-4">
        {/* Tabs */}
        <div className="flex gap-3 pb-2 border-b">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap cursor-pointer px-1.5 text-sm rounded-md font-medium ${
                activeTab === tab
                  ? "text-[#FFFFFF] bg-gradient-to-r from-[#FF6600] to-[#FF0000] "
                  : "text-[#212121]"
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-4 space-y-3 text-sm text-gray-700">
          <div className="flex justify-between">
            <span className="text-gray-500">Height</span>
            <span>-</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Body type</span>
            <span>-</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Hair color</span>
            <span>-</span>
          </div>
        </div>
      </div>

      {/* Gift Button */}
      <div className="p-4">
        <button className="w-full py-3 cursor-pointer bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white font-medium rounded-xl flex items-center justify-center gap-2 shadow">
          Send me a gift{" "}
          <Image src="/icons/gift.svg" alt="gift" width={20} height={20} />
        </button>
      </div>
    </div>
  );
}

export default MatchProfileDetails;

"use client";
import { useState } from "react";
import Image from "next/image";
import { MatchImage } from "@/types/Matches";
import { getImagePath } from "@/utils/image";
import GiftModal from "./giftModal";
import { useReaction } from "@/hooks/useReaction";

export interface UserDetails {
  id?: number;
  age?: number;
  dob?: string; // ISO date string e.g. "1997-08-27T00:00:00.000000Z"
  firstname?: string;
  lastname?: string;
  interests?: string; // comma-separated interests
  is_online?: boolean;
  last_seen?: string; // ISO datetime string
  profile_image?: string; // URL
  profile_data?: {
    general?: {
      height?: string;
      preferred_language?: string;
      working_status?: string;
    };
    lifestyle?: {
      drinking?: string;
      smoking?: string;
      religion?: string;
    };
    personality?: {
      interest?: string;
      love_language?: string;
      zodiac_sign?: string;
    };
  };
  intention?: string;
  relationships?: {
    images?: MatchImage[];
  };
}

interface MatchProfileDetailsProps {
  user: UserDetails | null; // allow null if sometimes missing
  userid?: number;
}

function MatchProfileDetails({ user, userid }: MatchProfileDetailsProps) {
  const [activeTab, setActiveTab] = useState("General");
  const [showGiftModal, setShowGiftModal] = useState(false);
  const { reactToUser, loading } = useReaction();

  console.log("passed user to details", user);

  // Use the passed user prop or fallback to default structure
  const userData: UserDetails = user || {
    id: userid || 1,
    age: 27,
    dob: "",
    firstname: "Unknown",
    lastname: "User",
    interests: "",
    is_online: false,
    last_seen: "",
    profile_image: "/images/profileDetail.svg",
    profile_data: {
      general: { height: "", preferred_language: "" },
      lifestyle: { drinking: "", smoking: "" },
      personality: { interest: "", love_language: "", zodiac_sign: "" },
    },
    intention: "",
    relationships: { images: [] },
  };

  const handleLike = async (user_id?: number) => {
    if (!user_id) return;
    console.log("liking user with id:", user_id);

    await reactToUser(user_id, "like");
  };

  const tabs = ["General", "Personality", "Life style"];

  // Function to render content based on active tab
  const renderTabContent = () => {
    const { profile_data } = userData;
    const general = profile_data?.general || {};
    const lifestyle = profile_data?.lifestyle || {};
    const personality = profile_data?.personality || {};

    switch (activeTab) {
      case "General":
        return (
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex justify-between">
              <span className="text-gray-500">Height</span>
              <span className="font-medium">{general.height || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Working Status</span>
              <span className="font-medium">
                {general.working_status || "-"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Preferred Language</span>
              <span className="font-medium">
                {general.preferred_language || "-"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Age</span>
              <span className="font-medium">{user?.age || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Intention</span>
              <span className="font-medium capitalize">
                {user?.intention ? user?.intention.replace("-", " ") : "-"}
              </span>
            </div>
          </div>
        );

      case "Personality":
        return (
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex justify-between">
              <span className="text-gray-500">Zodiac Sign</span>
              <span className="font-medium">
                {personality.zodiac_sign || "-"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Love Language</span>
              <span className="font-medium capitalize">
                {personality.love_language || "-"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Interests</span>
              <span className="font-medium">{personality.interest || "-"}</span>
            </div>
          </div>
        );

      case "Life style":
        return (
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex justify-between">
              <span className="text-gray-500">Religion</span>
              <span className="font-medium">{lifestyle.religion || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Drinking</span>
              <span className="font-medium">{lifestyle.drinking || "-"}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Smoking</span>
              <span className="font-medium">{lifestyle.smoking || "-"}</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-lg overflow-y-auto mx-auto bg-white rounded-2xl overflow-hidden shadow-sm">
      {/* Profile Image Section */}
      <div className="relative">
        <Image
          src={user?.profile_image || "/images/profileDetail.svg"}
          alt={`${user?.firstname || "User"} ${user?.lastname || ""}`}
          width={500}
          height={500}
          className="w-full h-64 object-cover"
        />

        {/* User Name Overlay */}
        <div className="absolute bottom-16 left-4">
          <h2 className="text-white text-2xl font-bold drop-shadow-lg">
            {user?.firstname || "Unknown"} {user?.lastname || "User"}
            {user?.age ? `, ${user?.age}` : ""}
          </h2>
        </div>

        {/* Top Right Icons */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => {
              handleLike(userData.id);
            }}
            disabled={loading}
            className="cursor-pointer rounded-full disabled:opacity-50 disabled:cursor-not-allowed">
            <Image
              src="/icons/heart-color.svg"
              alt="like"
              width={30}
              height={30}
            />
          </button>
          {/* <button className="cursor-pointer rounded-full">
            <Image
              src="/icons/report.svg"
              alt="report"
              width={30}
              height={30}
            />
          </button> */}
        </div>

        {/* Image Thumbnails */}
        <div className="absolute bottom-3 left-[30%] flex gap-2">
          {(user?.relationships?.images || [])
            .slice(0, 3)
            .map(
              (imageSrc, idx) => (
                console.log("image src", imageSrc),
                (
                  <Image
                    width={40}
                    height={40}
                    key={idx}
                    src={
                      getImagePath(imageSrc.attributes.path) ||
                      "/images/profileDetail.svg"
                    }
                    alt={`thumbnail ${idx + 1}`}
                    className="w-10 h-10 object-cover cursor-pointer rounded-md border-2 border-white"
                  />
                )
              )
            )}
          {(user?.relationships?.images?.length || 0) > 3 && (
            <div className="flex items-center bg-white relative px-10 justify-center text-black cursor-pointer bg-[url('/images/profileDetail.svg')] bg-cover bg-no-repeat rounded-md shadow text-xs font-medium">
              <button className="text-[#520618] absolute bg-white px-2 py-2 rounded-md cursor-pointer">
                See all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Details Section */}
      <div className="p-4">
        {/* Tabs */}
        <div className="flex justify-start items-center gap-3 pb-2 border-b">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap cursor-pointer px-3 py-1.5 text-sm rounded-md font-medium transition-all ${
                activeTab === tab
                  ? "text-[#FFFFFF] bg-gradient-to-r from-[#FF6600] to-[#FF0000]"
                  : "text-[#212121] hover:bg-gray-100"
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-4">{renderTabContent()}</div>
      </div>

      {showGiftModal && userid !== undefined && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowGiftModal(false)}>
          <div
            className="bg-transparent rounded-xl max-w-md w-full p-4"
            onClick={(e) => e.stopPropagation()} // prevent close on inside click
          >
            <GiftModal
              onClose={() => setShowGiftModal(false)}
              otherUserId={userid} // ✅ now always number
            />
          </div>
        </div>
      )}

      {/* Gift Button */}
      <div className="p-4">
        <button
          className="w-full py-3 cursor-pointer bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white font-medium rounded-xl flex items-center justify-center gap-2 shadow hover:shadow-lg transition-shadow"
          onClick={() => {
            setShowGiftModal(true);
          }}>
          Send me a gift
          <Image src="/icons/gift.svg" alt="gift" width={20} height={20} />
        </button>
      </div>
    </div>
  );
}

export default MatchProfileDetails;

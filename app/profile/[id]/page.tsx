"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios, { AxiosError } from "axios";
import Image from "next/image";
import { useAuthStore } from "@/store/useAuthStore";
import { useReaction } from "@/hooks/useReaction";
import GiftModal from "@/components/dashboard/matches/giftModal";
import { MatchImage } from "@/types/Matches";
import { getImagePath } from "@/utils/image";

export interface UserDetails {
  id?: number;
  type?: string;
  distance?: number | null;
  has_liked_me?: boolean;
  relationships?: {
    images?: MatchImage[];
  };
  attribute?: {
    age?: number;
    firstname?: string;
    lastname?: string;
    profile_image?: string;
    profile_data?: {
      general?: {
        height?: string;
        preferred_language?: string;
        working_status?: string;
      };
      lifestyle?: { drinking?: string; smoking?: string; religion?: string };
      personality?: {
        interest?: string;
        love_language?: string;
        zodiac_sign?: string;
      };
    };
    intention?: string;
  };
}

interface ApiResponse {
  data: {
    user: UserDetails;
  };
}

export default function ProfilePage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuthStore();
  const numericId = Array.isArray(id) ? Number(id[0]) : Number(id);
  const isValidId = !isNaN(numericId);

  const [user, setUser] = useState<UserDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id || !token) return;

    const fetchUserDetails = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await axios.get<ApiResponse>(
          `https://dev-api.ndloo.com/api/v1/general/user/${id}`,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        console.log("fetch user", res.data.data.user);
        setUser(res.data.data.user);
      } catch (err) {
        const axiosError = err as AxiosError<{ message?: string }>;
        setError(
          axiosError.response?.data?.message ||
            axiosError.message ||
            "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id, token]);

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Back button */}
        <button
          onClick={() => router.push("/dashboard/circles")}
          className="mb-6 px-4 py-2 bg-gray-200 cursor-pointer text-gray-800 rounded-md hover:bg-gray-300 transition">
          ← Back to Circles
        </button>

        {/* Content */}
        {loading && <p className="text-center text-gray-500">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}
        {user && isValidId && (
          <MatchProfileDetails userid={numericId} user={user} />
        )}
      </div>
    </div>
  );
}

/* ---------------- Profile Detail Component ---------------- */

export function MatchProfileDetails({
  user,
  userid,
}: {
  user: UserDetails | null;
  userid?: number;
}) {
  const [activeTab, setActiveTab] = useState("General");
  const [showGiftModal, setShowGiftModal] = useState(false);
  const { reactToUser, loading } = useReaction();

  const userData: UserDetails = user || {
    id: userid || 1,
    attribute: {
      age: 27,
      firstname: "Unknown",
      lastname: "User",
      profile_image: "/images/profileDetail.svg",
      profile_data: { general: {}, lifestyle: {}, personality: {} },
      intention: "",
    },
    relationships: { images: [] },
  };

  const [activeProfileImage, setActiveProfileImage] = useState(
    userData.attribute?.profile_image || "/images/profileDetail.svg"
  );

  useEffect(() => {
    setActiveProfileImage(
      userData.attribute?.profile_image || "/images/profileDetail.svg"
    );
  }, [userData.attribute?.profile_image]);

  const handleLike = async () => {
    if (!userData.id) return;
    await reactToUser(userData.id, "like");
  };

  const tabs = ["General", "Personality", "Life style"];

  const renderTabContent = () => {
    const general = userData?.attribute?.profile_data?.general || {};
    const lifestyle = userData?.attribute?.profile_data?.lifestyle || {};
    const personality = userData?.attribute?.profile_data?.personality || {};

    switch (activeTab) {
      case "General":
        return (
          <div className="space-y-3 text-sm text-gray-700">
            <InfoRow label="Height" value={general.height} />
            <InfoRow label="Working Status" value={general.working_status} />
            <InfoRow
              label="Preferred Language"
              value={general.preferred_language}
            />
            <InfoRow label="Age" value={userData?.attribute?.age?.toString()} />
            <InfoRow
              label="Intention"
              value={userData?.attribute?.intention?.replace("-", " ")}
              capitalize
            />
          </div>
        );
      case "Personality":
        return (
          <div className="space-y-3 text-sm text-gray-700">
            <InfoRow label="Zodiac Sign" value={personality.zodiac_sign} />
            <InfoRow
              label="Love Language"
              value={personality.love_language}
              capitalize
            />
            <InfoRow label="Interests" value={personality.interest} />
          </div>
        );
      case "Life style":
        return (
          <div className="space-y-3 text-sm text-gray-700">
            <InfoRow label="Religion" value={lifestyle.religion} />
            <InfoRow label="Drinking" value={lifestyle.drinking} />
            <InfoRow label="Smoking" value={lifestyle.smoking} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-lg w-full mx-auto bg-white rounded-2xl shadow-sm">
      {/* Profile Image Section */}
      <div className="relative overflow-hidden rounded-t-2xl ">
        <Image
          src={activeProfileImage}
          alt={`${userData.attribute?.firstname} ${userData.attribute?.lastname}`}
          width={500}
          height={500}
          className="w-full h-64 object-cover"
        />

        {/* Name & Age */}
        <div className="absolute bottom-16 left-4">
          <h2 className="text-2xl font-bold drop-shadow-lg">
            {userData?.attribute?.firstname} {userData?.attribute?.lastname}
            {userData?.attribute?.age ? `, ${userData?.attribute?.age}` : ""}
          </h2>
        </div>

        {/* Like Button */}
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={handleLike}
            disabled={loading}
            className="cursor-pointer rounded-full disabled:opacity-50 disabled:cursor-not-allowed">
            <Image
              src="/icons/heart-color.svg"
              alt="like"
              width={30}
              height={30}
            />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="absolute bottom-3 left-[30%] flex gap-2">
          {(userData.relationships?.images || [])
            .slice(0, 3)
            .map((imageSrc, idx) => {
              const path =
                getImagePath(imageSrc.attributes?.path) ||
                "/images/profileDetail.svg";
              return (
                <Image
                  key={idx}
                  width={40}
                  height={40}
                  src={path}
                  alt={`thumbnail ${idx + 1}`}
                  onClick={() => setActiveProfileImage(path)}
                  className={`w-10 h-10 object-cover cursor-pointer rounded-md border-2 ${
                    activeProfileImage === path
                      ? "border-[#FF0000]"
                      : "border-white"
                  }`}
                />
              );
            })}
        </div>
      </div>

      {/* Tabs */}
      <div className="p-4">
        <div className="flex justify-start items-center gap-3 pb-2 border-b">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap cursor-pointer px-3 py-1.5 text-sm rounded-md font-medium transition-all ${
                activeTab === tab
                  ? "text-white bg-gradient-to-r from-[#FF6600] to-[#FF0000]"
                  : "text-[#212121] hover:bg-gray-100"
              }`}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-4">{renderTabContent()}</div>
      </div>

      {/* Gift Modal */}
      {showGiftModal && userData.id && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setShowGiftModal(false)}>
          <div
            className="bg-transparent rounded-xl max-w-md w-full p-4"
            onClick={(e) => e.stopPropagation()}>
            <GiftModal
              onClose={() => setShowGiftModal(false)}
              otherUserId={userData.id}
            />
          </div>
        </div>
      )}

      {/* Gift Button */}
      <div className="p-4">
        <button
          className="w-full py-3 cursor-pointer bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white font-medium rounded-xl flex items-center justify-center gap-2 shadow hover:shadow-lg transition-shadow"
          onClick={() => setShowGiftModal(true)}>
          Send me a gift
          <Image src="/icons/gift.svg" alt="gift" width={20} height={20} />
        </button>
      </div>
    </div>
  );
}

function InfoRow({
  label,
  value,
  capitalize,
}: {
  label: string;
  value?: string;
  capitalize?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className={`font-medium ${capitalize ? "capitalize" : ""}`}>
        {value || "-"}
      </span>
    </div>
  );
}

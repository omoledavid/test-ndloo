"use client";

import Image from "next/image";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useState } from "react";
import { LucideArrowLeft } from "lucide-react";
import addImage from "@/public/icons/add-image.svg";
import editIcon from "@/public/icons/edit-pencil.svg";

// ---- Types ----
interface ProfileData {
  general: string | null;
  personality: string | null;
  lifestyle: string | null;
}

interface ImageAttributes {
  name: string;
  path: string;
  is_main: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

interface UserImage {
  type: string;
  id: number;
  attributes: ImageAttributes;
}

interface UserRelationships {
  images: UserImage[];
}

interface UserAttributes {
  firstname: string;
  lastname: string;
  email: string;
  age: number;
  dob: string;
  sex: string;
  coins: number;
  app_language: string;
  profile_image: string;
  status: string;
  push_notice: boolean;
  is_admin: boolean;
  is_online: boolean;
  last_seen: string;
  intention: string | null;
  work_status: string | null;
  love_language: string | null;
  interests: string | null;
  education: string | null;
  religion: string | null;
  smoking: string | null;
  social_life_style: string | null;
  lat: string | null;
  long: string | null;
  call_token: string;
  push_token: string | null;
  profile_data: ProfileData;
  on_boarding_progress: number;
  created_at: string;
}

interface User {
  type: string;
  id: number;
  attribute: UserAttributes;
  relationships: UserRelationships;
}

// ---- Component ----
export default function UserProfilePage() {
  const { user, loading, error } = useUserProfile() as {
    user: User | null;
    loading: boolean;
    error: unknown;
  };
  const [activeTab, setActiveTab] = useState<
    "general" | "personality" | "lifestyle"
  >("general");

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading...
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500">
        Failed to load profile
      </div>
    );
  }

  const { attribute, relationships } = user;
  const profileCompletion = attribute.on_boarding_progress ?? 0;

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <div className="relative">
        <div
          className="text-black flex items-center gap-3 py-4 px-2 "
          onClick={() => window.history.back()}>
          <LucideArrowLeft size={24} className=" cursor-pointer" />
          <p>Profile</p>
        </div>

        {/* Main Profile Image */}
        <Image
          src={attribute.profile_image}
          alt={`${attribute.firstname} ${attribute.lastname}`}
          width={500}
          height={500}
          className="w-full h-80 object-cover"
        />

        {/* Progress circle top right */}
        <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
          {profileCompletion}%
        </div>
      </div>

      {/* Image collection */}
      <div className="flex gap-2 px-4 mt-3 overflow-x-auto">
        {relationships?.images?.map((img) => (
          <div
            key={img.id}
            className="w-20 h-20 relative rounded-md overflow-hidden">
            <Image
              src={img.attributes.path}
              alt={img.attributes.name}
              fill
              className="object-cover"
            />
          </div>
        ))}
        <button className="w-20 h-20 flex items-center justify-center border-2 border-dashed border-gray-500 text-gray-400 text-sm rounded-md">
          <Image src={addImage} alt="Add" width={24} height={24} />
        </button>
      </div>

      {/* User info */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              {attribute.firstname} {attribute.lastname} {attribute.age}
            </h2>
            <p className="text-gray-800 text-sm">{attribute.email}</p>
          </div>

          <button className="bg-gradient-to-r from-[#FF6600] via-red-500 to-[#FF0000] text-white px-3 py-1 rounded-xl text-sm font-medium">
            Edit{" "}
            <Image
              src={editIcon}
              alt="Edit"
              width={16}
              height={16}
              className="inline ml-1"
            />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 px-4 mt-6 ">
        {(["general", "personality", "lifestyle"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 text-sm py-2 px-7 rounded-md capitalize ${
              activeTab === tab
                ? " text-white bg-gradient-to-r from-[#FF6600] via-red-500 to-[#FF0000]"
                : "text-black"
            }`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="px-4 py-3 text-sm">
        {activeTab === "general" && (
          <p>{attribute.profile_data?.general ?? "No general info"}</p>
        )}
        {activeTab === "personality" && (
          <p>{attribute.profile_data?.personality ?? "No personality info"}</p>
        )}
        {activeTab === "lifestyle" && (
          <p>{attribute.profile_data?.lifestyle ?? "No lifestyle info"}</p>
        )}
      </div>
    </div>
  );
}

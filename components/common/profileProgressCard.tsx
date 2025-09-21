"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useUserProfile } from "@/hooks/useUserProfile";

export default function ProfileProgressCard() {
  const router = useRouter();
  const { user, loading, error } = useUserProfile();

  if (loading) {
    return (
      <div className="flex items-center justify-center p-6">
        <p className="text-sm text-gray-400">Loading...</p>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center p-6">
        <p className="text-sm text-red-400">Failed to load profile</p>
      </div>
    );
  }

  const { attribute } = user;
  const profileCompletion = attribute.on_boarding_progress ?? 0;

  return (
    <div className="relative flex items-center justify-between bg-neutral-900 p-4 rounded-2xl">
      {/* Left Section: Avatar + Progress */}
      <div className="relative flex flex-col items-center w-full">
        <div className="relative w-24 h-24">
          {/* Circular progress ring */}
          <svg className="absolute top-0 left-0 w-full h-full transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="45%"
              stroke="currentColor"
              strokeWidth="6"
              className="text-neutral-700"
              fill="transparent"
            />
            <circle
              cx="50%"
              cy="50%"
              r="45%"
              stroke="url(#progressGradient)"
              strokeWidth="6"
              strokeDasharray={2 * Math.PI * 45}
              strokeDashoffset={
                2 * Math.PI * 45 * (1 - profileCompletion / 100)
              }
              strokeLinecap="round"
              fill="transparent"
            />
            <defs>
              <linearGradient
                id="progressGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%">
                <stop offset="0%" stopColor="#FF6600" />
                <stop offset="100%" stopColor="#FF0000" />
              </linearGradient>
            </defs>
          </svg>

          {/* User avatar */}
          <Image
            src={attribute.profile_image || "/default-avatar.png"}
            alt={`${attribute.firstname} ${attribute.lastname}`}
            fill
            className="rounded-full object-cover p-1"
          />

          {/* Progress % */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-semibold bg-black/70 text-white px-2 py-1 rounded">
              {profileCompletion}%
            </span>
          </div>

          {/* Arrow navigation */}
          {/* <button
            onClick={() => router.push("/dashboard/profile")}
            className="p-2 rounded-full hover:bg-neutral-800 transition">
            <ChevronRight className="w-6 h-6 text-gray-400" />
          </button> */}
        </div>

        {/* User Info */}
        <div className="ml-4">
          {profileCompletion < 100 && (
            <button
              onClick={() => router.push("/dashboard/onboarding")}
              className="px-3 py-1 text-xs bg-neutral-800 text-gray-200 rounded-md mb-1 hover:bg-neutral-700 transition">
              Complete profile
            </button>
          )}
          <p className="text-white font-medium text-lg">
            {attribute.firstname} {attribute.lastname} {attribute.age}
          </p>
        </div>
      </div>
    </div>
  );
}

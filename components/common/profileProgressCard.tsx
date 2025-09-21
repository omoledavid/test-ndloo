"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { LucideArrowRight } from "lucide-react";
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
    <div className="relative bg-white text-black py-8">
      {/* Close button top-right */}
      {
        <button
          onClick={() => {
            console.log("move to profile");
          }}
          aria-label="Close"
          className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-white/10 transition">
          <LucideArrowRight size={20} />
        </button>
      }

      {/* Content centered */}
      <div className="flex flex-col items-center gap-3 text-center">
        {/* Avatar with progress ring */}
        <div className="relative w-20 h-20">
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
        </div>

        {/* User Info */}
        <div>
          <p className="text-black font-medium text-lg leading-tight">
            {attribute.firstname} {attribute.lastname}
          </p>
          <p className="text-sm text-black">{attribute.age} years</p>

          {profileCompletion < 100 && (
            <button
              onClick={() => router.push("/dashboard/profile")}
              className="mt-2 px-3 py-1 text-xs bg-neutral-800 text-gray-200 rounded-md hover:bg-neutral-700 transition">
              {profileCompletion < 100 ? " Complete profile" : "Update Profile"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

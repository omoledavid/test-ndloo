"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Heart, MessageCircle, Gift, ArrowRight } from "lucide-react";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
dayjs.extend(relativeTime);
import { User } from "@/types/Matches";
interface ProfileCardProps {
  user: User;
  distance?: number; // kilometers
  onLike?: () => void;
  onMessage?: () => void;
  onGift?: () => void;
  onNext?: () => void;
}

export default function ProfileCard({
  user,
  distance,
  onLike,
  onMessage,
  onGift,
  onNext,
}: ProfileCardProps) {
  const images = user.relationships.images;
  const [currentIndex, setCurrentIndex] = useState(0);

  const age = dayjs().diff(dayjs(user.attribute.dob), "year");
  const interests = user.attribute.interests.split(",");

  const handleNextImage = () => {
    if (images.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }
  };

  const currentImage =
    images.length > 0 ? images[currentIndex].attributes.path : "/default.jpg";

  return (
    <div
      className="relative w-full h-[550px] rounded-2xl overflow-hidden shadow-lg"
      onClick={handleNextImage}>
      {/* Background/Profile Image */}
      <Image
        src={currentImage}
        alt={`${user.attribute.firstname} ${user.attribute.lastname}`}
        fill
        className="object-cover"
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Action buttons (right side) */}
      <div className="absolute right-3 top-1/3 flex flex-col space-y-4 z-20">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onGift?.();
          }}
          className="bg-red-600 rounded-full p-3 shadow-lg">
          <Gift className="text-white" size={20} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onLike?.();
          }}
          className="bg-red-600 rounded-full p-3 shadow-lg">
          <Heart className="text-white" size={20} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onMessage?.();
          }}
          className="bg-red-600 rounded-full p-3 shadow-lg">
          <MessageCircle className="text-white" size={20} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext?.();
          }}
          className="bg-red-600 rounded-full p-3 shadow-lg">
          <ArrowRight className="text-white" size={20} />
        </button>
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-4 left-4 right-4 text-white z-20">
        {/* Status + Name + Age */}
        <div className="flex items-center gap-2">
          {user.attribute.is_online && (
            <span className="w-3 h-3 bg-green-500 rounded-full"></span>
          )}
          <h2 className="font-bold text-lg">
            {user.attribute.firstname} {user.attribute.lastname} {age}
          </h2>
        </div>

        {/* Distance */}
        {distance && (
          <p className="text-sm text-gray-200 mt-1">
            {distance} kilometers away from you
          </p>
        )}

        {/* Interests */}
        <div className="flex flex-wrap gap-2 mt-2">
          {interests.map((interest) => (
            <span
              key={interest}
              className="px-3 py-1 bg-white/10 rounded-full text-xs">
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

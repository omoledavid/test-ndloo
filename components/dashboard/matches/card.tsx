import React from "react";
import { Heart, MessageCircle, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import matches from "@/public/images/match-profile.svg";
export default function ProfileCard() {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl overflow-hidden shadow-xl">
      {/* Main Image */}
      <div className="relative h-96 bg-gradient-to-br from-gray-200 to-gray-400">
        <Image
          src={matches}
          alt="Profile"
          fill
          className="w-full h-full object-cover"
        />

        {/* Action buttons on the right */}
        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 space-y-3">
          <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-red-600 transition-colors">
            <Heart className="w-6 h-6 text-white fill-current" />
          </button>
          <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:bg-red-600 transition-colors">
            <MessageCircle className="w-6 h-6 text-white" />
          </button>
          <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 cursor-pointer transition-colors">
            <Phone className="w-6 h-6 text-white" />
          </button>
          <button className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors cursor-pointer ">
            <MapPin className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Online indicator */}
        <div className="absolute top-4 left-4 flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span className="text-white text-sm font-medium">Big Brd Cuz</span>
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-6">
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <h2 className="text-2xl font-bold text-gray-900">Virtue Andrew</h2>
          <span className="text-2xl font-light text-gray-600">23</span>
        </div>

        <div className="flex items-center text-gray-600 mb-6">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">Uyo, Akwa Ibom</span>
        </div>

        {/* Tags */}
        <div className="flex space-x-3">
          <span className="px-4 py-2 bg-gray-900 text-white text-sm rounded-full">
            Dogs
          </span>
          <span className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-full">
            Hockey
          </span>
          <span className="px-4 py-2 bg-gray-200 text-gray-700 text-sm rounded-full">
            Tech
          </span>
        </div>
      </div>
    </div>
  );
}

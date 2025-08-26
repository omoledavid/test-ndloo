"use client";
import React, { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import Image from "next/image";
import axios from "axios";

interface User {
  id: string;
  name: string;
  age: number;
  location: string;
  avatar: string;
  lastActive: string; // e.g. "3 days ago"
}

const endpoints = {
  whoLikesMe: "/api/users/who-likes-me",
  myLikes: "/api/users/my-likes",
  myDislikes: "/api/users/my-dislikes",
  blockedUsers: "/api/users/blocked",
};

function CirclesPage() {
  const [activeTab, setActiveTab] =
    useState<keyof typeof endpoints>("whoLikesMe");
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers(activeTab);
  }, [activeTab]);

  const fetchUsers = async (tab: keyof typeof endpoints) => {
    setLoading(true);
    try {
      const res = await axios.get(endpoints[tab], {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setUsers(res.data);
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4  w-full ">
      {/* Top buttons */}
      <div className="flex  gap-3 mb-6">
        <button
          onClick={() => setActiveTab("whoLikesMe")}
          className={`px-4 py-2 rounded-md cursor-pointer text-sm font-medium ${
            activeTab === "whoLikesMe"
              ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}>
          Who likes me
        </button>
        <button
          onClick={() => setActiveTab("myLikes")}
          className={`px-4 py-2 rounded-md cursor-pointer text-sm font-medium ${
            activeTab === "myLikes"
              ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}>
          My likes
        </button>
        <button
          onClick={() => setActiveTab("myDislikes")}
          className={`px-4 py-2 rounded-md cursor-pointer text-sm font-medium ${
            activeTab === "myDislikes"
              ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}>
          My dislikes
        </button>
        <button
          onClick={() => setActiveTab("blockedUsers")}
          className={`px-4 py-2 rounded-md cursor-pointer text-sm font-medium ${
            activeTab === "blockedUsers"
              ? "bg-black text-white"
              : "bg-gray-200 text-gray-700"
          }`}>
          Blocked users
        </button>
      </div>

      {/* User grid */}
      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : users.length === 0 ? (
        <p className="text-center text-gray-500">No users found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {users.map((user) => (
            <ProfileCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProfileCard({ user }: { user: User }) {
  return (
    <div className="relative bg-white rounded-2xl overflow-hidden shadow-md">
      <Image
        src={user.avatar}
        alt={user.name}
        width={400}
        height={300}
        className="w-full h-64 object-cover"
      />
      <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded-md">
        {user.lastActive}
      </div>
      <button className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded-md">
        Unblock
      </button>

      <div className="p-3 bg-gradient-to-t from-black/80 via-black/60 to-transparent absolute bottom-0 w-full text-white">
        <h3 className="text-lg font-semibold">
          {user.name} {user.age}
        </h3>
        <p className="flex items-center text-sm mt-1">
          <MapPin size={14} className="mr-1" /> {user.location}
        </p>
        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          <span className="px-2 py-1 bg-red-500 rounded-md">5 km away</span>
          <span className="px-2 py-1 bg-gray-700 rounded-md">
            Looking for company
          </span>
        </div>
      </div>
    </div>
  );
}

export default CirclesPage;

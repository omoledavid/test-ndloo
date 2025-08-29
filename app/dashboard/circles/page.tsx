"use client";
import React, { useState, useEffect } from "react";
// import { MapPin } from "lucide-react";
// import Image from "next/image";
import axios from "axios";
import { useCircleStore } from "@/store/useCircleStore";
import { useAuthStore } from "@/store/useAuthStore";
import MyCircleCard, {
  ProfileCardDemo,
} from "@/components/dashboard/circles/profileCard";
import SearchAndFilter from "@/components/dashboard/circles/searchAndFilter";
interface User {
  id: string;
  name: string;
  age: number;
  location: string;
  avatar: string;
  lastActive: string; // e.g. "3 days ago"
}

function CirclesPage() {
  const { token } = useAuthStore();
  const { circle, fetchCircle } = useCircleStore();
  useEffect(() => {
    if (token) {
      console.log("Fetching circle data with token:", token);

      fetchCircle(token);
    }
  }, [fetchCircle, token]);

  console.log("Circle Data:", circle);

  const [activeTab, setActiveTab] = useState();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   fetchUsers(activeTab);
  // }, [activeTab]);

  // const fetchUsers = async (token) => {
  //   setLoading(true);
  //   try {
  //     const res = await axios.get(
  //       "https://dev-api.ndloo.com/api/v1/user/my-circle",
  //       {
  //         headers: { Authorization: `Bearer ${token})}` },
  //       }
  //     );

  //     console.log("Users API Response:", res.data);
  //     // setUsers(res.data);
  //   } catch (error) {
  //     console.error("Failed to fetch users", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  return (
    <div className="md:px-4 bg-black md:bg-white h-full  w-full ">
      <SearchAndFilter />
      {/* Top buttons */}
      <div className="flex md:justify-start justify-center w-full px-2 py-2 gap-3 mb-6">
        <button
          onClick={() => setActiveTab("whoLikesMe")}
          className={`md:px-4 md:py-2 rounded-md cursor-pointer text-sm font-medium ${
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
              ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
              : "bg-gray-200 text-gray-700"
          }`}>
          Blocked users
        </button>
      </div>

      <ProfileCardDemo />

      {/* User grid */}
      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : users.length === 0 ? (
        <p className="text-center text-gray-500">No users found</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {users.map((user) => (
            <MyCircleCard
              key={user.id}
              image={user.avatar}
              name={user.name}
              age={user.age}
              distance={user.location}
              timeAgo={user.lastActive}
              isOnline={false}
              tags={["5 km away", "Looking for company"]}
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
              className=""
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CirclesPage;

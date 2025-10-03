"use client";
import React, { useState, useEffect } from "react";
import { useCircleStore } from "@/store/useCircleStore";
import { useAuthStore } from "@/store/useAuthStore";
import MyCircleCard from "@/components/dashboard/circles/profileCard";
import { MatchUser } from "@/types/Matches";
// import EmptyState from "@/components/common/emptyState";
import Link from "next/link";
import { useRouter } from "next/navigation";
import EmptyState from "@/components/dashboard/EmptyState";

function CirclesPage() {
  const [activeTab, setActiveTab] = useState("matches");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { token } = useAuthStore();
  const { circle, fetchCircle } = useCircleStore();

  useEffect(() => {
    if (token) {
      setLoading(true);
      fetchCircle(token).finally(() => setLoading(false));
    }
  }, [fetchCircle, token]);

  // choose which array of users to show
  const getUsers = () => {
    switch (activeTab) {
      case "whoLikesMe":
        return circle?.likes_received || [];
      case "myLikes":
        return circle?.who_i_like || [];
      case "matches":
        return circle?.matched || [];
      case "blockedUsers":
        return circle?.blocked || [];
      default:
        return [];
    }
  };

  const users = getUsers();
  console.log("this is user", users[0]?.attribute);

  // helpers
  const calculateAge = (dob: string | null, fallbackAge: number | null) => {
    if (fallbackAge) return fallbackAge;
    if (!dob) return "N/A";
    const birthDate = new Date(dob);
    const age =
      new Date().getFullYear() -
      birthDate.getFullYear() -
      (new Date().getMonth() < birthDate.getMonth() ||
      (new Date().getMonth() === birthDate.getMonth() &&
        new Date().getDate() < birthDate.getDate())
        ? 1
        : 0);
    return age;
  };

  const formatTimeAgo = (lastSeen: string) => {
    const diff = Date.now() - new Date(lastSeen).getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="md:px-4 h-full w-full">
      {/* Tabs */}
      <div className="w-full flex justify-center gap-1 my-4  h-10 ">
        {[
          { key: "matches", label: "Matches " },
          { key: "whoLikesMe", label: "Who likes me" },
          { key: "myLikes", label: "My likes" },
          { key: "blockedUsers", label: "Blocked users" },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-shrink-0 px-2 py-1 rounded-md mt-2 cursor-pointer text-sm font-medium whitespace-nowrap ${
              activeTab === tab.key
                ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* User grid */}
      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : users.length === 0 ? (
        <div className="flex flex-col items-center justify-between  gap-2 ">
          <EmptyState message="No Matches found" />
          <button
            className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] py-2 px-12 rounded-xl mt-3  text-white text-center"
            onClick={() => {
              router.push("/dashboard/matches");
            }}>
            Go to matches
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {users.map((user: MatchUser) => (
            <Link key={user.id} href={`/profile/${user.id}`}>
              <MyCircleCard
                userId={user.id}
                key={user.id}
                activeTab={activeTab}
                image={
                  user.attribute.profile_image || "/images/default-avatar.jpg"
                }
                name={`${user.attribute.firstname} ${user.attribute.lastname}`}
                age={calculateAge(user.attribute.dob, user.attribute?.age)}
                timeAgo={formatTimeAgo(user.attribute.last_seen)}
                distance="51 kilometers away" // replace with actual if API provides
                isOnline={user.attribute.is_online}
                tags={
                  user.attribute.interests
                    ? user.attribute.interests.split(",")
                    : ["No interests"]
                }
                description={`Interests: ${
                  user.attribute.interests || "No interests shared"
                }`}
                className=""
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default CirclesPage;

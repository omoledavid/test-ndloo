"use client";
import React, { useState, useEffect } from "react";
import { useCircleStore } from "@/store/useCircleStore";
import { useAuthStore } from "@/store/useAuthStore";
import MyCircleCard from "@/components/dashboard/circles/profileCard";
import { MatchUser } from "@/types/Matches";

import { UserDetails } from "@/app/profile/[id]/page";
import { MatchProfileDetails } from "@/app/profile/[id]/page";

// import EmptyState from "@/components/common/emptyState";
import Link from "next/link";
import { useRouter } from "next/navigation";
import EmptyState from "@/components/dashboard/EmptyState";


function CirclesPage() {
  const [activeTab, setActiveTab] = useState("matches");
  const [loading, setLoading] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserDetails | null>(null);

  const router = useRouter();
  const { token } = useAuthStore();
  const { circle, fetchCircle } = useCircleStore();

  useEffect(() => {
    if (token) {
      setLoading(true);
      fetchCircle(token).finally(() => setLoading(false));
    }
  }, [fetchCircle, token]);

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
    <div className="md:px-4 h-full w-full flex flex-col md:flex-row">
      {/* Left side – User list */}
      <div className="flex-1 flex mt-6 md:mt-0 flex-col">
        {/* Tabs */}
        <div className="w-full flex gap-2 my-4 h-10 justify-center md:justify-start">
          {[
            { key: "matches", label: "Matches " },
            { key: "whoLikesMe", label: "Who likes me" },
            { key: "myLikes", label: "My likes" },
            { key: "blockedUsers", label: "Blocked users" },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-shrink-0 px-3 py-1 rounded-md mt-2 cursor-pointer text-sm font-medium whitespace-nowrap ${
                activeTab === tab.key
                  ? "bg-gradient-to-r from-orange-500 to-red-500 text-white"
                  : "bg-gray-200 text-gray-700"
              }`}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* User grid */}
        <div className="flex-1 overflow-hidden">
          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : users.length === 0 ? (
            <div className="flex flex-col items-center justify-between gap-2">
              <EmptyState />
              <button
                className="bg-gradient-to-r from-[#FF6600] to-[#FF0000] py-2 px-12 rounded-xl mt-3 text-white text-center"
                onClick={() => {
                  router.push("/dashboard/matches");
                }}>
                Go to matches
              </button>
            </div>
          ) : (
            <div className="h-full overflow-y-auto pr-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {users.map((user: MatchUser) => (
                  <div
                    key={user.id}
                    onClick={() =>
                      setSelectedUser({
                        id: user.id,
                        attribute: {
                          ...user.attribute,
                          profile_data: user.attribute.profile_data
                            ? {
                                ...user.attribute.profile_data,
                                general:
                                  user.attribute.profile_data.general === null
                                    ? undefined
                                    : user.attribute.profile_data.general,
                                lifestyle:
                                  user.attribute.profile_data.lifestyle === null
                                    ? undefined
                                    : user.attribute.profile_data.lifestyle,
                                personality:
                                  user.attribute.profile_data.personality ===
                                  null
                                    ? undefined
                                    : user.attribute.profile_data.personality,
                              }
                            : undefined,
                        },
                        relationships: user.relationships,
                      })
                    }
                    className="cursor-pointer">
                    <MyCircleCard
                      userId={user.id}
                      activeTab={activeTab}
                      image={
                        user.attribute.profile_image ||
                        "/images/default-avatar.jpg"
                      }
                      name={`${user.attribute.firstname} ${user.attribute.lastname}`}
                      age={calculateAge(
                        user.attribute.dob,
                        user.attribute?.age
                      )}
                      timeAgo={formatTimeAgo(user.attribute.last_seen)}
                      distance="51 kilometers away"
                      isOnline={user.attribute.is_online}
                      tags={
                        user.attribute.interests
                          ? user.attribute.interests.split(",")
                          : ["No interests"]
                      }
                      description={`Interests: ${
                        user.attribute.interests || "No interests shared"
                      }`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right side – Profile detail panel (desktop) */}
      <div className="hidden md:block w-[400px] flex-shrink-0 pl-4 overflow-y-auto">
        {selectedUser ? (
          <MatchProfileDetails user={selectedUser} userid={selectedUser.id} />
        ) : (
          <div className="h-full flex items-center justify-center text-gray-400">
            Select a user to view details
          </div>
        )}
      </div>


      {/* Mobile full screen overlay */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-white md:hidden overflow-y-auto">

      {/* User grid */}
      {loading ? (
        <p className="text-center text-gray-500">Loading...</p>
      ) : users.length === 0 ? (
        <div className="flex flex-col items-center justify-between  gap-2 ">
          <EmptyState message="No Matches found" />

          <button
            onClick={() => setSelectedUser(null)}
            className="absolute top-4 left-4 z-50 bg-gray-100 text-black px-3 py-1 rounded-md shadow text-sm">
            ← Back
          </button>
          <MatchProfileDetails user={selectedUser} userid={selectedUser.id} />
        </div>
      )}
    </div>
  );
}

export default CirclesPage;

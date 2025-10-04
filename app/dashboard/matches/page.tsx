"use client";
import React, { useEffect, useState } from "react";
import ProfileCard from "@/components/dashboard/matches/profileCard";
import { useAuthStore } from "@/store/useAuthStore";
import { useMatches } from "@/hooks/useMatches";
import MatchProfileDetails from "@/components/dashboard/matches/details";
import LiveStream from "@/components/dashboard/matches/live";
import { MatchUser } from "@/types/Matches";

function MatchesPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { user } = useAuthStore();
  const { matches, loading, error, fetchMatches } = useMatches();

  useEffect(() => {
    if (user) {
      fetchMatches();
    }
  }, [user, fetchMatches]);

  const nextUser = () => {
    setCurrentIndex((prev) =>
      matches.length > 0 ? (prev + 1) % matches.length : 0
    );
  };

  if (loading) return <p>Loading matches...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (matches.length === 0) return <p>No matches found.</p>;

  const selectedUser: MatchUser = matches[currentIndex];

  return (
    <div
      className="
        h-[95%] flex flex-col md:flex-row gap-4
        w-full
      ">
      {/* Left side (Profile Card) */}
      <div className="flex-1 flex justify-center items-center">
        <ProfileCard
          key={selectedUser.id}
          user={selectedUser}
          distance={selectedUser.distance ?? 0}
          hasLikedMe={selectedUser.has_liked_me}
          onNext={nextUser}
          onLike={() => console.log("liked", selectedUser.id)}
        />
      </div>

      {/* Right side (Details + Live stream) → desktop only */}
      <div
        className="
    hidden md:flex flex-col gap-4
    w-[35%] min-w-[320px] h-auto
  ">
        <LiveStream />
        <MatchProfileDetails
          user={{
            ...selectedUser,
            attribute: {
              ...selectedUser.attribute,
              profile_data: {
                ...selectedUser.attribute?.profile_data,
                general: selectedUser.attribute?.profile_data?.general
                  ? {
                      height:
                        selectedUser.attribute.profile_data.general["height"],
                      preferred_language:
                        selectedUser.attribute.profile_data.general[
                          "preferred_language"
                        ],
                      working_status:
                        selectedUser.attribute.profile_data.general[
                          "working_status"
                        ],
                    }
                  : undefined,
                lifestyle: selectedUser.attribute?.profile_data?.lifestyle
                  ? {
                      drinking:
                        selectedUser.attribute.profile_data.lifestyle[
                          "drinking"
                        ],
                      smoking:
                        selectedUser.attribute.profile_data.lifestyle[
                          "smoking"
                        ],
                      religion:
                        selectedUser.attribute.profile_data.lifestyle[
                          "religion"
                        ],
                    }
                  : undefined,
                personality: selectedUser.attribute?.profile_data?.personality
                  ? {
                      interest:
                        selectedUser.attribute.profile_data.personality[
                          "interest"
                        ],
                      love_language:
                        selectedUser.attribute.profile_data.personality[
                          "love_language"
                        ],
                      zodiac_sign:
                        selectedUser.attribute.profile_data.personality[
                          "zodiac_sign"
                        ],
                    }
                  : undefined,
              },
            },
          }}
        />
      </div>
    </div>
  );
}

export default MatchesPage;

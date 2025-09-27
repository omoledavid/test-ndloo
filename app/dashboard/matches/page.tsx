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

  console.log("selected match", selectedUser);

  return (
    <div className="h-full flex gap-2">
      <ProfileCard
        key={selectedUser.id}
        user={selectedUser}
        distance={selectedUser.distance ?? 0}
        hasLikedMe={selectedUser.has_liked_me}
        onNext={nextUser}
        onLike={() => {
          console.log("liked", selectedUser.id);
        }}
      />

      <div className="hidden md:flex flex-col gap-2 h-full overflow-hidden">
        {/* <LiveStream />
        <MatchProfileDetails user={selectedUser} /> */}
      </div>
    </div>
  );
}

export default MatchesPage;

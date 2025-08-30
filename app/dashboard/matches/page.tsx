"use client";
import React, { useEffect, useState } from "react";
import ProfileCard from "@/components/dashboard/matches/profileCard";
import { useAuthStore } from "@/store/useAuthStore";
import { Match } from "@/types/Matches";
import { useMatchesStore } from "@/store/useMatchesStore";
import { getRandomItem } from "@/lib/utils";
import MatchProfileDetails from "@/components/dashboard/matches/details";
import LiveStream from "@/components/dashboard/matches/live";

function MatchesPage() {
  console.log("Rendering MatchesPage");
  const [matches, setMatches] = useState<Match[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { token, user } = useAuthStore();

  console.log("Auth Store - Token:", token);
  console.log("Auth Store - User:", user);

  useEffect(() => {
    const loadMatches = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await useMatchesStore.getState().fetchMatches();
        console.log("Fetched matches data:", data);

        const randomMatch = getRandomItem(data);
        console.log("Random Match:", randomMatch.item.attribute);

        if (randomMatch.item) {
          setMatches([randomMatch.item]);
          setSelectedMatch(randomMatch.item.attribute); // Set the selected match for details
        } else {
          setMatches([]);
          setSelectedMatch(null);
        }
      } catch (err) {
        console.log(err);
        setError("Failed to load matches.");
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, [user]);

  // Function to handle match selection (useful if you want to allow switching between matches)
  const handleMatchSelect = (match: Match) => {
    setSelectedMatch(match);
  };

  if (loading) return <p>Loading matches...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-6 grid grid-cols-1 mx-auto md:max-w-7xl pt-3 md:grid-cols-2 gap-2 h-full w-full">
      <div className="space-y-4">
        {matches.map((match) => (
          <ProfileCard
            key={match.id}
            user={match}
            distance={5}
            onClick={() => handleMatchSelect(match)} // Optional: allow clicking to select
          />
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <LiveStream />
        {/* Pass the selected match (single user object) instead of the entire array */}
        <MatchProfileDetails user={selectedMatch} />
      </div>
    </div>
  );
}

export default MatchesPage;

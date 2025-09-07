"use client";
import React, { useEffect, useState } from "react";
import ProfileCard from "@/components/dashboard/matches/profileCard";
import { useAuthStore } from "@/store/useAuthStore";
import { Match } from "@/types/Matches";
import { User } from "@/types/Matches"; // ✅ should import from User types
import { useMatchesStore } from "@/store/useMatchesStore";
import { matchToUser } from "@/components/dashboard/matches/matchToUser";
import MatchProfileDetails from "@/components/dashboard/matches/details";
import LiveStream from "@/components/dashboard/matches/live";

function MatchesPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuthStore();

  useEffect(() => {
    const loadMatches = async () => {
      setLoading(true);
      setError(null);
      try {
        const matches: Match[] | null | undefined = await useMatchesStore
          .getState()
          .fetchMatches();

        if (matches) {
          const converted = matches.map(matchToUser);
          setUsers(converted);
          setCurrentIndex(0); // start with the first
        }
      } catch (err) {
        console.error(err);
        setError("Failed to load matches.");
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, [user]);

  const nextUser = () => {
    setCurrentIndex((prev) => (prev + 1) % users.length); // loop back to start
  };

  if (loading) return <p>Loading matches...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (users.length === 0) return <p>No matches found.</p>;

  const selectedUser = users[currentIndex];

  return (
    <div className="space-y-6 grid grid-cols-1 mx-auto md:max-w-7xl pt-3 md:grid-cols-2 gap-2 h-full w-full">
      <div className="space-y-4">
        <ProfileCard
          key={selectedUser.id}
          user={selectedUser}
          distance={5}
          onNext={nextUser} // ✅ click cycles to next
        />
      </div>

      <div className="md:flex flex-col gap-2 hidden">
        <LiveStream />
        {selectedUser && <MatchProfileDetails user={selectedUser.attribute} />}
      </div>
    </div>
  );
}

export default MatchesPage;

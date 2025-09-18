"use client";
import React, { useEffect, useState } from "react";
import ProfileCard from "@/components/dashboard/matches/profileCard";
import { useAuthStore } from "@/store/useAuthStore";
import { Match, User } from "@/types/Matches";
import { useMatchesStore } from "@/store/useMatchesStore";
import { matchToUser } from "@/components/dashboard/matches/matchToUser";
import MatchProfileDetails from "@/components/dashboard/matches/details";
import LiveStream from "@/components/dashboard/matches/live";
import ImageSlides from "@/components/onboarding/ImageSlides";
import { UserDetails } from "@/components/dashboard/matches/details";
import MatchesCard from "@/components/dashboard/matches/matchesCard";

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

          setCurrentIndex(0);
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
    setCurrentIndex((prev) => (prev + 1) % users.length);
  };

  if (loading) return <p>Loading matches...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (users.length === 0) return <p>No matches found.</p>;
  const selectedUser = users[currentIndex];
  const normalizedUser: UserDetails = {
    ...selectedUser,
    relationships: {
      images:
        selectedUser.relationships?.images?.map((img) => img.attributes) || [],
    },
  };

  console.log("matches", users);

  return (
    <div className="space-y-4">
      <MatchesCard />
      <h2 className="text-blue-800">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellat nemo
        atque, in similique maxime debitis totam illo vel quo quasi? Sint id
        facilis suscipit quae explicabo neque! Non, eos!
      </h2>
    </div>
  );
}

export default MatchesPage;

//  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mx-auto md:max-w-7xl h-full w-full pt-3">
//       {/* Left column */}
//       <div className="flex flex-col h-full">
//         <ProfileCard
//           key={selectedUser.id}
//           user={selectedUser}
//           distance={5}
//           onNext={nextUser}
//         />
//       </div>

//       {/* Right column (desktop only) */}
//       <div className="hidden md:flex flex-col gap-2 h-full overflow-hidden">
//         <LiveStream />
//         {selectedUser && <MatchProfileDetails user={normalizedUser} />}
//       </div>
//     </div>

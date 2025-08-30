"use client";
import React, { useEffect, useState } from "react";
import ProfileCard from "@/components/dashboard/matches/profileCard";
import { useAuthStore } from "@/store/useAuthStore";
// import axios from "axios";
// import { AxiosError } from "axios";
import { Match } from "@/types/Matches";
import { useMatchesStore } from "@/store/useMatchesStore";
import { getRandomItem } from "@/lib/utils";
function MatchesPage() {
  console.log("Rendering MatchesPage");
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { token, user } = useAuthStore();
  let ransdomMatch;
  console.log("Auth Store - Token:", token);
  console.log("Auth Store - User:", user);

  useEffect(() => {
    const loadMatches = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await useMatchesStore.getState().fetchMatches();

        console.log("Fetched matches data:", data);
        ransdomMatch = getRandomItem(data);

        console.log("Random Match:", ransdomMatch);

        setMatches(ransdomMatch.item ? [ransdomMatch.item] : []);
      } catch (err) {
        console.log(err);

        setError("Failed to load matches.");
      } finally {
        setLoading(false);
      }
    };

    loadMatches();
  }, []);

  // const fetchMatches = async (): Promise<Match[] | null> => {
  //   try {
  //     console.log("Fetching matches with token:", token);

  //     if (!token) {
  //       throw new Error("No authentication token found");
  //     }

  //     const response = await axios.post(
  //       `https://dev-api.ndloo.com/api/v1/user/matches`,
  //       {
  //         headers: {
  //           Accept: "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //       }
  //     );

  //     return response.data?.data ?? response.data; // adjust depending on API response structure
  //   } catch (error) {
  //     if (error instanceof AxiosError) {
  //       console.error("Axios error:", {
  //         message: error.message,
  //         status: error.response?.status,
  //         data: error.response?.data,
  //       });
  //     } else {
  //       console.error("Unexpected error:", error);
  //     }
  //     return null;
  //   }
  // };

  if (loading) return <p>Loading matches...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="space-y-6 w-full ">
      {matches.map((user) => (
        <ProfileCard key={user.id} user={user} distance={5} />
      ))}
    </div>
  );
}

export default MatchesPage;

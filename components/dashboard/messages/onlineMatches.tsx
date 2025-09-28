"use client";
import { useEffect, useState, useCallback } from "react";
import axios, { AxiosError } from "axios";
import Image from "next/image";
import { useAuthStore } from "@/store/useAuthStore";

interface User {
  id: number;
  attribute: {
    full_name: string;
    avatar?: string; // image URL
    is_online: boolean;
  };
}

interface Conversation {
  id: number;
  attribute: {
    other_user: User;
  };
}

export default function OnlineMatches() {
  const { token } = useAuthStore();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchConversations = useCallback(async () => {
    if (!token) return;

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(
        "https://dev-api.ndloo.com/api/v1/user/messages/conversations",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
          timeout: 10000,
        }
      );

      const convs: Conversation[] = res.data?.data?.data || [];
      setConversations(convs);
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      let errorMessage = "Failed to fetch conversations";

      if (axiosErr.code === "ECONNABORTED") {
        errorMessage = "Request timed out. Please check your connection.";
      } else if (axiosErr.response?.status === 401) {
        errorMessage = "Authentication failed. Please log in again.";
      } else if (axiosErr.response?.data?.message) {
        errorMessage = axiosErr.response.data.message;
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  const onlineUsers = conversations
    .map((c) => c.attribute.other_user)
    // .filter((u) => u.attribute.is_online);


    console.log("online users", onlineUsers);
    

  return (
    <div className="p-4 text-black ">
      <div className="flex items-center gap-2 mb-3">
        <h2 className="font-semibold">Online matches</h2>
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
      </div>

      {loading && <p className="text-sm text-gray-500">Loading...</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}

      <div className="flex gap-6 overflow-x-auto">
        {/* {onlineUsers.length === 0 && !loading ? (
          <p className="text-sm text-gray-500">No online matches</p>
        ) : (
          onlineUsers.map((user) => (
            <div
              key={user.id}
              className="flex flex-col items-center min-w-[80px]">
              <div className="relative w-16 h-16 rounded-full overflow-hidden">
                {user.attribute.avatar ? (
                  <Image
                    src={user.attribute.avatar}
                    alt={user.attribute.full_name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-300 flex items-center justify-center text-white text-sm">
                    {user?.attribute?.full_name}
                  </div>
                )}
              </div>
              <p className="text-sm mt-1">{user?.attribute?.full_name}</p>
            </div>
          ))
        )} */}
      </div>
    </div>
  );
}

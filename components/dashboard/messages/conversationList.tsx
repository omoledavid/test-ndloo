"use client";
import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import { useMarkMessagesRead } from "@/hooks/useMarkMessageRead";

type UserAttribute = {
  firstname: string;
  id: number;
  lastname: string;
  profile_image: string | null;
  is_online: boolean;
  last_seen: string;
  status: string;
};

type OtherUserAttribute = {
  firstname: string;
  lastname: string;
  email: string;
  age: number;
  dob: string;
  is_online: boolean;
  profile_image: string | null;
};

type OtherUser = {
  id: number;
  attribute: OtherUserAttribute;
  relationships: {
    images: { url: string }[];
  };
};
type User = {
  id: number;
  attribute: UserAttribute;
};

type Message = {
  id: number;
  attribute: {
    content: string;
    created_at: string;
    is_read: boolean;
  };
};
type Props = {
  onSelectConversation: (conv: {
    conversationId?: number;
    id: number;
    recipientId: number;
    recipientName: string;
    isOnline?: boolean;
    recipientAvatar: string | null;
  }) => void;
};

type Conversation = {
  id: number;
  type: string;
  attribute: {
    auth_user: User;
    other_user: {
      id: number;
      attribute: {
        firstname: string;
        lastname: string;
        email: string;
        age: number;
        dob: string;
        is_online: boolean;
        profile_image?: string | null;
      };
      relationships: {
        images: { url: string }[];
      };
    };
    last_message?: Message;
    messages?: Message[];
    unread_count: number;
    created_at: string;
    updated_at: string;
  };
};

export default function ConversationsList({ onSelectConversation }: Props) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const { markAsRead } = useMarkMessagesRead();
  const { token } = useAuthStore();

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
          timeout: 10000, // 10 second timeout
        }
      );

      // console.log("fetch conversations", res);

      // res.data.data.data.map((a: any) => {
      //   console.log(
      //     "a-value",
      //     a["attribute"]["other_user"]["attribute"]["is_online"]
      //   );
      // });

      const convs: Conversation[] = res.data?.data?.data || [];
      // console.log("convs", convs);

      setConversations(convs);
      setRetryCount(0); // Reset retry count on success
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

  const handleSelectConversation = async (conv: Conversation) => {
    const user = conv.attribute.other_user?.attribute;
    const recipientId = conv.attribute.other_user?.id;

    // ✅ Call parent callback
    onSelectConversation({
      id: conv.id,
      recipientId: recipientId,
      recipientName: `${user.firstname} ${user.lastname}`,
      recipientAvatar: user?.profile_image ?? null,
      isOnline: user.is_online,
    });

    // ✅ Mark messages as read on backend
    await markAsRead(conv.id);

    // ✅ Optimistically update local state
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conv.id
          ? {
              ...c,
              attribute: {
                ...c.attribute,
                messages: c.attribute.messages?.map((m) => ({
                  ...m,
                  attribute: { ...m.attribute, is_read: true },
                })),
                unread_count: 0,
              },
            }
          : c
      )
    );
  };

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
    fetchConversations();
  };

  const formatTime = (dateString: string) => {
    const messageDate = new Date(dateString);
    const now = new Date();
    const diffInHours =
      (now.getTime() - messageDate.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return messageDate.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else if (diffInHours < 48) {
      return "Yesterday";
    } else if (diffInHours < 168) {
      return messageDate.toLocaleDateString([], { weekday: "short" });
    } else {
      return messageDate.toLocaleDateString([], {
        month: "short",
        day: "numeric",
      });
    }
  };

  const getOnlineStatus = (user: User["attribute"]) => {
    if (user.is_online) {
      return { status: "online", text: "Online", color: "bg-green-500" };
    }

    const lastSeen = new Date(user.last_seen);
    const now = new Date();
    const diffInMinutes = (now.getTime() - lastSeen.getTime()) / (1000 * 60);

    if (diffInMinutes < 5) {
      return { status: "recently", text: "Just now", color: "bg-yellow-500" };
    } else if (diffInMinutes < 60) {
      return {
        status: "recently",
        text: `${Math.floor(diffInMinutes)}m ago`,
        color: "bg-yellow-500",
      };
    } else if (diffInMinutes < 1440) {
      // 24 hours
      return {
        status: "recent",
        text: `${Math.floor(diffInMinutes / 60)}h ago`,
        color: "bg-gray-400",
      };
    } else {
      return { status: "offline", text: "Offline", color: "bg-gray-300" };
    }
  };

  const truncateMessage = (message: string, maxLength: number = 50) => {
    return message.length > maxLength
      ? `${message.substring(0, maxLength)}...`
      : message;
  };

  // Loading skeleton
  if (loading && conversations.length === 0) {
    return (
      <div className="p-4">
        <h2 className="text-sm font-semibold text-gray-600 mb-3">
          Online matches
        </h2>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center space-x-3 animate-pulse">
              <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-32"></div>
              </div>
              <div className="w-8 h-3 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state with retry
  if (error && conversations.length === 0) {
    return (
      <div className="p-4">
        <h2 className="text-sm font-semibold text-gray-600 mb-3">
          Online matches
        </h2>
        <div className="text-center py-8">
          <div className="text-red-500 mb-2">⚠️</div>
          <p className="text-sm text-gray-600 mb-3">{error}</p>
          <button
            onClick={handleRetry}
            disabled={loading}
            className="px-4 py-2 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            {loading ? "Retrying..." : "Try Again"}
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (!loading && conversations.length === 0) {
    return (
      <div className="p-4">
        <h2 className="text-sm font-semibold text-gray-600 mb-3">
          Online matches
        </h2>
        <div className="text-center py-8">
          <div className="text-gray-400 mb-2">💬</div>
          <p className="text-sm text-gray-500">No conversations yet</p>
          <p className="text-xs text-gray-400 mt-1">
            Start chatting with your matches!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className=" bg-white">
      {/* sticky header  */}
      <div className="flex items-center justify-between mb-3 px-4 py-3 border-b border-gray-200 bg-white sticky top-0 z-10">
        <h2 className="text-sm font-semibold text-gray-600">Chats</h2>
        {loading && conversations.length > 0 && (
          <div className="w-4 h-4 border-2 border-t-transparent rounded-full animate-spin"></div>
        )}
      </div>

      {/* scrollable list  */}
      <div className=" overflow-y-hidden flex flex-col gap-2 px-2 h-full ">
        {conversations.map((conv) => {
          const user = conv.attribute.other_user?.attribute;
          const lastMessage = conv.attribute.last_message?.attribute;
          const recipientId = conv.attribute.other_user?.id;
          // const onlineStatus = conv.attribute.other_user?.

          // console.log("user", user);

          const unreadCount =
            conv.attribute.messages?.filter(
              (msg: Message) => !msg.attribute.is_read
            ).length || 0;
          const time = lastMessage ? formatTime(lastMessage.created_at) : "";
          const isUnread = unreadCount > 0;
          // const isActive = conv.attribute.other_user?.attribute.is_online;
          const onlineStatus = conv.attribute.other_user?.attribute.is_online;

          return (
            <div
              key={conv.id}
              role="button"
              tabIndex={0}
              className={`
                flex items-center justify-between p-3 rounded-xl transition-all duration-200 cursor-pointer
                hover:bg-gray-50 active:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:ring-opacity-50
                ${
                  isUnread
                    ? "bg-blue-50 border border-blue-100"
                    : "hover:shadow-sm"
                }
              `}
              onClick={() => {
                // Handle conversation selection
                console.log("Selected conversation:", conv.id);
                handleSelectConversation(conv);
                onSelectConversation({
                  id: conv.id,
                  recipientId: recipientId,
                  recipientName: `${user.firstname} ${user.lastname}`,
                  recipientAvatar: user?.profile_image ?? null,
                  isOnline: onlineStatus,
                });
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  console.log("Selected conversation:", conv.id);
                }
              }}>
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                {/* Profile image with online indicator */}
                <div className="relative flex-shrink-0">
                  <div className="relative w-12 h-12">
                    <Image
                      src={user?.profile_image || "/images/profile.svg"}
                      alt=""
                      sizes="48px"
                      fill
                      className="rounded-xl object-cover ring-2 ring-white"
                    />
                  </div>

                  {/* Dynamic online indicator */}
                  <div
                    className={`absolute -bottom-1 -right-1 w-4 h-4 border-2 border-white rounded-full ${
                      onlineStatus ? "bg-green-500" : "bg-gray-300"
                    }`}
                    title={onlineStatus ? "" : ""}></div>
                </div>

                <div className="flex flex-col min-w-0 flex-1">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`text-sm truncate ${
                        isUnread
                          ? "font-semibold text-gray-900"
                          : "font-medium text-gray-800"
                      }`}>
                      {user?.firstname} {user?.lastname}
                    </span>
                    {isUnread && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <p
                      className={`text-xs truncate max-w-[140px] ${
                        isUnread ? "text-gray-700 font-medium" : "text-gray-500"
                      }`}>
                      {lastMessage?.content
                        ? truncateMessage(lastMessage.content)
                        : "No messages yet"}
                    </p>
                    {/* Online status text for recently active users */}
                    {onlineStatus ? "online" : "offline"}
                  </div>
                </div>
              </div>

              {/* Time and unread badge */}
              <div className="flex flex-col items-end space-y-1 flex-shrink-0">
                {time && (
                  <span
                    className={`text-xs ${
                      isUnread ? "text-blue-600 font-medium" : "text-gray-400"
                    }`}>
                    {time}
                  </span>
                )}
                {unreadCount > 0 && (
                  <span
                    className="bg-blue-500 text-white text-xs font-semibold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1.5"
                    aria-label={`${unreadCount} unread messages`}>
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pull to refresh indicator */}
      {loading && conversations.length > 0 && (
        <div className="text-center mt-2">
          <span className="text-xs text-gray-500">Refreshing...</span>
        </div>
      )}

      {/* Error banner for refresh errors */}
      {error && conversations.length > 0 && (
        <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-xs text-red-600">{error}</span>
            <button
              onClick={handleRetry}
              className="text-xs text-red-600 hover:text-red-800 font-medium">
              Retry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

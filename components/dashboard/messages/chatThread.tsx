"use client";

import { useMessageStore } from "@/store/useMessageStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useMessageChannel } from "@/hooks/useMessageChannel";

interface ChatThreadProps {
  otherUserId: number;
}

export default function ChatThread({ otherUserId }: ChatThreadProps) {
  const { user } = useAuthStore();
  const { messages } = useMessageStore();

  // Normalize userId as number
  const userId = user?.id ? Number(user.id) : 0;

  // Subscribe to your own channel
  useMessageChannel(userId);

  return (
    <div className="flex flex-col space-y-2 p-4 overflow-y-auto h-full">
      {messages
        .filter(
          (m) =>
            (m.senderId === userId && m.recipientId === otherUserId) ||
            (m.senderId === otherUserId && m.recipientId === userId)
        )
        .map((msg) => (
          <div
            key={msg.id}
            className={`max-w-xs p-2 rounded-lg ${
              msg.senderId === userId
                ? "bg-gradient-to-r from-red-500 to-orange-500 text-white self-end"
                : "bg-gray-200 text-black self-start"
            }`}>
            {msg.content}
          </div>
        ))}
    </div>
  );
}

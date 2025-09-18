// hooks/useMessageChannel.ts
"use client";

import { useEffect } from "react";
import { pusherClient } from "@/lib/pusherClient";
import { useMessageStore } from "@/store/useMessageStore";

interface NewMessageEvent {
  id: string;
  sender_id: number;
  recipient_id: number;
  content: string;
  created_at: string;
}

export function useMessageChannel(userId: number) {
  const addMessage = useMessageStore((s) => s.addMessage);

  useEffect(() => {
    if (!userId) return;

    const channel = pusherClient.subscribe(`private-user-${userId}`);

    channel.bind("new-message", (data: NewMessageEvent) => {
      addMessage({
        id: data.id,
        senderId: data.sender_id,
        recipientId: data.recipient_id,
        content: data.content,
        createdAt: data.created_at,
      });
    });

    return () => {
      pusherClient.unsubscribe(`private-user-${userId}`);
    };
  }, [userId, addMessage]);
}

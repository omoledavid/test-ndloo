import { io } from "socket.io-client";
import { useEffect } from "react";

const socket = io("https://dev-api.ndloo.com", {
  auth: { token },
});

useEffect(() => {
  if (!conversationId) return;

  // Listen for new messages
  socket.on("message", (msg: ApiMessage) => {
    if (msg.attribute.conversation_id === conversationId) {
      setMessages((prev) => [
        ...prev,
        {
          id: msg.id,
          sender_id: msg.attribute.sender_id,
          content: msg.attribute.content,
          created_at: msg.attribute.created_at,
        },
      ]);
    }
  });

  return () => {
    socket.off("message");
  };
}, [conversationId]);

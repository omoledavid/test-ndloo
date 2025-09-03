"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { useState } from "react";
import ChatArea from "@/components/dashboard/messages/chat";
import Chat from "@/components/dashboard/messages/chat";
import ConversationsList from "@/components/dashboard/messages/conversationList";
import MessagingComponent from "@/components/dashboard/messages/messaging";
import ChatSearchComponent from "@/components/dashboard/messages/search";
import Image from "next/image";
import chatAreaBg from "@/public/images/chatAreaBg.svg";
function MessagesPage() {
  const { token } = useAuthStore();
  const [selectedConversation, setSelectedConversation] = useState<any>(null);

  return (
    <div className="flex h-screen w-full">
      <div className="w-1/3 border-r">
        <ConversationsList
          onSelectConversation={(conv) => setSelectedConversation(conv)}
        />
      </div>
      <div className="flex-1">
        {selectedConversation ? (
          <ChatArea
            conversationId={selectedConversation.id}
            recipientId={selectedConversation.recipientId}
            recipientName={selectedConversation.recipientName}
            recipientAvatar={selectedConversation.recipientAvatar}
            token={token}
            {...selectedConversation}
          />
        ) : (
          <div className="flex items-center justify-center bg-[] h-full relative ">
            <Image
              src={chatAreaBg}
              alt="chat background"
              className="absolute inset-0 w-full h-full object-cover"
            />
            Select a conversation
          </div>
        )}
      </div>
    </div>
  );
}

export default MessagesPage;

"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect, useState } from "react";
import ChatArea from "@/components/dashboard/messages/chat";
import Chat from "@/components/dashboard/messages/chat";
import ConversationsList from "@/components/dashboard/messages/conversationList";
import MessagingComponent from "@/components/dashboard/messages/messaging";
import ChatSearchComponent from "@/components/dashboard/messages/search";
import { ConversationSelection } from "@/types/Conversation";
import Image from "next/image";
import chatAreaBg from "@/public/images/chatAreaBg.svg";
import OnlineMatches from "@/components/dashboard/messages/onlineMatches";
function MessagesPage() {
  const { token } = useAuthStore();
  const [selectedConversation, setSelectedConversation] =
    useState<ConversationSelection | null>(null);

  const handleSelectConversation = (conv: ConversationSelection) => {
    const otherUser = conv;
    console.log("other user", otherUser);

    setSelectedConversation(conv);
  };

  useEffect(() => {
    console.log("selected conversation", selectedConversation);
  }, [selectedConversation]);

  return (
    <div className="flex h-screen w-full">
      <div className="w-1/3 border-r">
        {/* <ChatSearchComponent /> */}
        <OnlineMatches />
        <ConversationsList onSelectConversation={handleSelectConversation} />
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
          <div className="flex items-center font-semibold text-xl bg-[#FF0000] justify-center bg-[] h-full relative ">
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

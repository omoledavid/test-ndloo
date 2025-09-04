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

  const handleSelectConversation = (conv: any) => {
    const recipient = conv;

    console.log("conv", conv);

    setSelectedConversation({
      id: conv.id, // conversation id
      recipientId: recipient?.id,
      recipientName: `${conv.recipientName ?? ""}`,
      recipientAvatar: conv.recipientAvatar,
    });
  };

  console.log("selected", selectedConversation);

  return (
    <div className="flex h-screen w-full">
      <div className="w-1/3 border-r">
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

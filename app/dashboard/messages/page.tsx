"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect, useState } from "react";
import ChatArea from "@/components/dashboard/messages/chat";
import ConversationsList from "@/components/dashboard/messages/conversationList";
import OnlineMatches from "@/components/dashboard/messages/onlineMatches";
import { ConversationSelection } from "@/types/Conversation";
import Image from "next/image";
import chatAreaBg from "@/public/images/chatAreaBg.svg";
import { createPortal } from "react-dom";
// import { useReverbStore } from "@/store/useReverbStore";

function MessagesPage() {
  const { token } = useAuthStore();
  const [selectedConversation, setSelectedConversation] =
    useState<ConversationSelection | null>(null);
  // const { subscribe, unsubscribe } = useReverbStore();

  // useEffect(() => {
  //   const channel = subscribe("private-chat.1"); // example
  //   channel?.bind("message.sent", (data: unknown) => {
  //     console.log("[MessagesPage] New message:", data);
  //   });

  //   return () => {
  //     unsubscribe("private-chat.1");
  //   };
  // }, [subscribe, unsubscribe]);

  const handleSelectConversation = (conv: ConversationSelection) => {
    setSelectedConversation(conv);
  };

  const handleBack = () => {
    setSelectedConversation(null);
  };

  useEffect(() => {
    console.log("selected conversation Id", selectedConversation?.id);
  }, [selectedConversation?.id]);

  return (
    <div className=" w-full bg-red-800 h-full flex relative">
      {/* Sidebar */}
      <div
        className={`h-full border-r border-gray-200 flex flex-col
          ${
            selectedConversation
              ? "hidden md:flex md:w-[25%]"
              : "w-full md:w-[25%]"
          }`}>
        <OnlineMatches />
        <div className="flex-1 overflow-y-auto">
          <ConversationsList onSelectConversation={handleSelectConversation} />
        </div>
      </div>

      {/* Chat area placeholder (desktop idle state) */}
      {/* {!selectedConversation && (
        <div className="hidden md:flex w-full h-full items-center bg-[#F00000] justify-center relative">
          <Image
            src={chatAreaBg}
            alt="chat background"
            className="absolute inset-0 w-full h-full object-cover"
            priority
          />
          <p className="relative z-10 text-white text-lg">
            Select a conversation to start chatting
          </p>
        </div>
      )} */}

      {/* Fullscreen chat overlay (blocks clicks to layout & bottom nav) */}
      {selectedConversation ? (
        // Desktop split view
        <div className="hidden md:flex flex-1 h-full">
          <ChatArea
            token={token!}
            conversationId={selectedConversation.id}
            recipientId={selectedConversation.recipientId}
            recipientName={selectedConversation.recipientName}
            recipientAvatar={selectedConversation.recipientAvatar}
            // no onBack → no overlay
          />
        </div>
      ) : (
        <div className="hidden md:flex w-full h-full bg-[#F00000]  items-center justify-center relative">
          <Image
            src={chatAreaBg}
            alt="chat background"
            className="absolute inset-0 w-full h-full object-cover"
            priority
          />
          <p className="relative z-10 text-white text-lg">
            Select a conversation to start chatting
          </p>
        </div>
      )}

      {/* Mobile Fullscreen Chat */}
      {selectedConversation && (
        <div className="absolute inset-0 z-80 flex md:hidden">
          <ChatArea
            token={token!}
            conversationId={selectedConversation.id}
            recipientId={selectedConversation.recipientId}
            recipientName={selectedConversation.recipientName}
            recipientAvatar={selectedConversation.recipientAvatar}
            onBack={handleBack} // 🔙 Back button works here
          />
        </div>
      )}
    </div>
  );
}

export default MessagesPage;

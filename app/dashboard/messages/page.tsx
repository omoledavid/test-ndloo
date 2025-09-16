"use client";
import { useAuthStore } from "@/store/useAuthStore";
import { useEffect, useState } from "react";
import ChatArea from "@/components/dashboard/messages/chat";
import ConversationsList from "@/components/dashboard/messages/conversationList";
import OnlineMatches from "@/components/dashboard/messages/onlineMatches";
import { ConversationSelection } from "@/types/Conversation";
import Image from "next/image";
import arrowBack from "@/public/icons/arrow-left.svg";
import chatAreaBg from "@/public/images/chatAreaBg.svg";
import call from "@/public/icons/call.svg";
// import Pusher from "pusher-js";
import dots from "@/public/icons/3dots.svg";
function MessagesPage() {
  const { token } = useAuthStore();
  const [selectedConversation, setSelectedConversation] =
    useState<ConversationSelection | null>(null);

  // const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY as string, {
  //   cluster: "eu",
  // });

  // const channel = pusher.subscribe("my-channel");
  // channel.bind("my-event", function (data: data) {
  //   alert(JSON.stringify(data));
  // });

  // Setup Pusher client only in the browser
  useEffect(() => {
    async function initPusher() {
      if (!process.env.NEXT_PUBLIC_PUSHER_KEY) {
        console.error("Missing NEXT_PUBLIC_PUSHER_KEY");
        return;
      }

      const Pusher = (await import("pusher-js")).default;

      const pusher = new Pusher(process.env.NEXT_PUBLIC_PUSHER_KEY, {
        cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
      });

      const channel = pusher.subscribe("my-channel");
      channel.bind("my-event", (data: unknown) => {
        console.log("Received Pusher event:", data);
      });

      return () => {
        pusher.disconnect();
      };
    }

    const cleanup = initPusher();
    return () => {
      cleanup && cleanup instanceof Function && cleanup();
    };
  }, []);

  const handleSelectConversation = (conv: ConversationSelection) => {
    console.log("selected conv", conv);

    setSelectedConversation(conv);
  };

  const handleBack = () => {
    setSelectedConversation(null);
  };

  useEffect(() => {
    console.log("selected conversation Id", selectedConversation?.id);
  }, [selectedConversation?.id]);

  return (
    <div className="h-screen w-full flex">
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

      {/* Chat area */}
      <div
        className={`h-full bg-gray-100 flex-1
          ${selectedConversation ? "w-full" : "hidden md:flex"}`}>
        {selectedConversation ? (
          <div className="flex flex-col h-full">
            {/* Chat header with back button (mobile only) */}
            <div className="flex items-center p-3 border-b bg-white md:hidden">
              <button
                onClick={handleBack}
                className="p-2 mr-2 rounded-full hover:bg-gray-100">
                <Image src={arrowBack} alt="back" />
              </button>
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-white w-full border-gray-200">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Image
                      src={
                        selectedConversation.recipientAvatar ||
                        "/images/profile.svg"
                      }
                      alt={selectedConversation.recipientName}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover border-2 border-gray-100"
                    />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {selectedConversation.recipientName}
                    </h3>
                    <p className="text-xs text-gray-500">Online</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Image
                    src={call}
                    alt="call"
                    className="w-6 h-6 cursor-pointer"
                  />
                  <Image
                    src={dots}
                    alt="more options"
                    className="w-6 h-6 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <ChatArea
              token={token!}
              conversationId={selectedConversation.id}
              recipientId={selectedConversation.recipientId}
              recipientName={selectedConversation.recipientName}
              recipientAvatar={selectedConversation.recipientAvatar}
            />
          </div>
        ) : (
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
        )}
      </div>
    </div>
  );
}

export default MessagesPage;

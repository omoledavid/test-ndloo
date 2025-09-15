"use client";
// import React, { useState, useMemo } from "react";
// import { Search, X, MessageCircle, Clock, User } from "lucide-react";

const ChatSearchComponent = () => {
  // const [searchTerm, setSearchTerm] = useState("");
  // const [isSearchFocused, setIsSearchFocused] = useState(false);

  // // Sample chat data - replace with your actual chat array
  // const chats = [
  //   {
  //     id: 1,
  //     name: "John Doe",
  //     lastMessage: "Hey there! How are you doing today?",
  //     timestamp: "2 hours ago",
  //     unreadCount: 3,
  //     avatar: "JD",
  //     isOnline: true,
  //   },
  //   {
  //     id: 2,
  //     name: "Sarah Wilson",
  //     lastMessage: "Can we schedule a meeting for tomorrow?",
  //     timestamp: "1 day ago",
  //     unreadCount: 0,
  //     avatar: "SW",
  //     isOnline: false,
  //   },
  //   {
  //     id: 3,
  //     name: "Team Alpha",
  //     lastMessage: "Project deadline has been moved to next week",
  //     timestamp: "3 days ago",
  //     unreadCount: 12,
  //     avatar: "TA",
  //     isOnline: false,
  //   },
  //   {
  //     id: 4,
  //     name: "Mike Johnson",
  //     lastMessage: "Thanks for your help with the presentation!",
  //     timestamp: "1 week ago",
  //     unreadCount: 0,
  //     avatar: "MJ",
  //     isOnline: true,
  //   },
  //   {
  //     id: 5,
  //     name: "Design Team",
  //     lastMessage: "New mockups are ready for review",
  //     timestamp: "2 weeks ago",
  //     unreadCount: 5,
  //     avatar: "DT",
  //     isOnline: false,
  //   },
  // ];

  // // Search functionality
  // const filteredChats = useMemo(() => {
  //   if (!searchTerm.trim()) {
  //     return chats;
  //   }

  //   return chats.filter(
  //     (chat) =>
  //       chat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //       chat.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  //   );
  // }, [searchTerm, chats]);

  // const clearSearch = () => {
  //   setSearchTerm("");
  // };

  // const handleChatClick = (chat) => {
  //   console.log("Selected chat:", chat);
  //   // Implement your chat selection logic here
  // };

  return (
    <div>
      <h2 className="text-black">Chats</h2>
      <div>
        <input type="text" name="chat" id="chats" />
      </div>
    </div>
  );
};

export default ChatSearchComponent;

// <div className="w-full max-w-md mx-auto bg-white border border-gray-200 rounded-lg shadow-sm">
//   {/* Header */}
//   <div className="p-4 border-b border-gray-200 flex ">
//     <h2 className="text-lg font-semibold text-gray-900 mb-3">Chats</h2>

//     {/* Search Input */}
//     <div className="relative">
//       <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//         <Search
//           className={`h-4 w-4 ${
//             isSearchFocused ? "text-blue-500" : "text-gray-400"
//           }`}
//         />
//       </div>
//       <input
//         type="text"
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         onFocus={() => setIsSearchFocused(true)}
//         onBlur={() => setIsSearchFocused(false)}
//         placeholder="Search chats..."
//         className="block w-full pl-10 pr-10 py-2  rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 outline-none text-sm"
//       />
//       {searchTerm && (
//         <button
//           onClick={clearSearch}
//           className="absolute inset-y-0 right-0 pr-3 flex items-center">
//           <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
//         </button>
//       )}
//     </div>

//     {/* Search Results Count */}
//     {searchTerm && (
//       <div className="mt-2 text-xs text-gray-500">
//         {filteredChats.length}{" "}
//         {filteredChats.length === 1 ? "result" : "results"} found
//       </div>
//     )}
//   </div>

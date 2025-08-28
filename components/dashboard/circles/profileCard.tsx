import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import virtueDp from "@/public/images/virtueDp.jpg";
import andrea from "@/public/images/andrea.jpg";
import kira from "@/public/images/kira.jpg";

function MyCircleCard({
  image,
  name,
  age,
  timeAgo = "3 days ago",
  distance = "51 kilometers away from you",
  description = "Hello I'm a playful young girl ready to company you I will spend time. I'm 22",
  tags = ["18-25", "Videos", "Photos"],
  isOnline = true,
  className = "",
}) {
  return (
    <div
      className={`relative w-full max-w-sm mx-auto bg-white rounded-xl shadow-lg cursor-pointer overflow-hidden ${className}`}>
      {/* Time indicator */}
      <div className="absolute top-3 left-3 z-10 text-white text-shadow-lg text-lg px-2 py-1 rounded flex items-center gap-1">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        {timeAgo}
      </div>

      {/* Unlock button */}
      <button className="absolute top-3 right-3 z-10 shadow-2xl bg-white text-[#AA0000] text-xs font-semibold px-4 py-2 rounded-lg transition-colors">
        Unblock
      </button>

      {/* Main image */}
      <div className="relative h-72 sm:h-80 md:h-96">
        <Image
          src={image}
          alt={`${name}'s profile`}
          width={400}
          height={600}
          className=" object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

        {/* Profile info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex items-center gap-2 mb-2">
            {isOnline && (
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            )}
            <h3 className="text-xl font-semibold">
              {name} {age}
            </h3>
          </div>

          <p className="text-sm text-gray-300 flex gap-2 mb-2">
            <MapPin /> {distance}
          </p>

          {/* Tags */}
          <div className="flex gap-2 mb-3">
            {tags.map((tag, index) => (
              <span
                key={index}
                className=" border-2 border-white text-white text-xs px-3 py-1 rounded-md">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-sm text-gray-200 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default MyCircleCard;

// Demo component showing multiple profile cards
// const ProfileCardDemo = () => {
//   const sampleProfiles = [
//     {
//       image: virtueDp,
//       name: "Virtue Andrew",
//       age: 23,
//       description:
//         "Hello I'm a playful young girl ready to company you I will spend time. I'm 22",
//       tags: ["18-25", "Videos", "Photos"],
//       isOnline: true,
//     },
//     {
//       image: andrea,
//       name: "Sarah Johnson",
//       age: 25,
//       description:
//         "Love traveling and meeting new people. Looking for genuine connections!",
//       tags: ["21-30", "Travel", "Music"],
//       isOnline: false,
//       timeAgo: "1 day ago",
//       distance: "23 kilometers away from you",
//     },
//     {
//       image: kira,
//       name: "Emma Wilson",
//       age: 28,
//       description:
//         "Fitness enthusiast and coffee lover. Let's explore the city together!",
//       tags: ["25-35", "Fitness", "Coffee"],
//       isOnline: true,
//       timeAgo: "2 hours ago",
//       distance: "8 kilometers away from you",
//     },
//     {
//       image: andrea,
//       name: "Sarah Johnson",
//       age: 25,
//       description:
//         "Love traveling and meeting new people. Looking for genuine connections!",
//       tags: ["21-30", "Travel", "Music"],
//       isOnline: false,
//       timeAgo: "1 day ago",
//       distance: "23 kilometers away from you",
//     },
//     {
//       image: andrea,
//       name: "Sarah Johnson",
//       age: 25,
//       description:
//         "Love traveling and meeting new people. Looking for genuine connections!",
//       tags: ["21-30", "Travel", "Music"],
//       isOnline: false,
//       timeAgo: "1 day ago",
//       distance: "23 kilometers away from you",
//     },
//     {
//       image: virtueDp,
//       name: "Virtue Andrew",
//       age: 23,
//       description:
//         "Hello I'm a playful young girl ready to company you I will spend time. I'm 22",
//       tags: ["18-25", "Videos", "Photos"],
//       isOnline: true,
//     },
//     {
//       image: andrea,
//       name: "Sarah Johnson",
//       age: 25,
//       description:
//         "Love traveling and meeting new people. Looking for genuine connections!",
//       tags: ["21-30", "Travel", "Music"],
//       isOnline: false,
//       timeAgo: "1 day ago",
//       distance: "23 kilometers away from you",
//     },
//     {
//       image: kira,
//       name: "Emma Wilson",
//       age: 28,
//       description:
//         "Fitness enthusiast and coffee lover. Let's explore the city together!",
//       tags: ["25-35", "Fitness", "Coffee"],
//       isOnline: true,
//       timeAgo: "2 hours ago",
//       distance: "8 kilometers away from you",
//     },
//     {
//       image: kira,
//       name: "Emma Wilson",
//       age: 28,
//       description:
//         "Fitness enthusiast and coffee lover. Let's explore the city together!",
//       tags: ["25-35", "Fitness", "Coffee"],
//       isOnline: true,
//       timeAgo: "2 hours ago",
//       distance: "8 kilometers away from you",
//     },
//     {
//       image: kira,
//       name: "Emma Wilson",
//       age: 28,
//       description:
//         "Fitness enthusiast and coffee lover. Let's explore the city together!",
//       tags: ["25-35", "Fitness", "Coffee"],
//       isOnline: true,
//       timeAgo: "2 hours ago",
//       distance: "8 kilometers away from you",
//     },
//   ];

//   return (
//     <div className="min-h-screen p-4">
//       <div className="max-w-7xl mx-auto">
//         {/* <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
//           Profile Card Component Demo
//         </h1> */}

//         {/* Grid layout for responsive cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
//           {sampleProfiles.map((profile, index) => (
//             <MyCircleCard
//               key={index}
//               {...profile}
//               className="transform hover:scale-105 transition-transform duration-300"
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileCardDemo;

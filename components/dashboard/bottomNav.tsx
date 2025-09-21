"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import AsideMenu from "./asideMenu";

import matches from "@/public/icons/lovelymobile.svg";
import messages from "@/public/icons/messagesmobile.svg";
import mycircle from "@/public/icons/heartmobile.svg";
import more from "@/public/icons/moremobile.svg";
import golive from "@/public/icons/video-playmobile.svg";

// active icons
import activeMatches from "@/public/icons/lovelyActive.svg";
import activeMessages from "@/public/icons/messagesActive.svg";
import activeMycircle from "@/public/icons/heartActive.svg";
import activeMore from "@/public/icons/moreActive.svg";
import activeGolive from "@/public/icons/video-playActive.svg";

const mobileNavItems = [
  {
    label: "Matches",
    href: "/dashboard/matches",
    icon: matches,
    activeIcon: activeMatches,
  },
  {
    label: "Go live",
    href: "/dashboard/live",
    icon: golive,
    activeIcon: activeGolive,
  },
  {
    label: "Messages",
    href: "/dashboard/messages",
    icon: messages,
    activeIcon: activeMessages,
  },
  {
    label: "My Circle",
    href: "/dashboard/circles",
    icon: mycircle,
    activeIcon: activeMycircle,
  },
  { label: "More", href: "#", icon: more, activeIcon: activeMore },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [showAside, setShowAside] = useState(false);
  const [activeTab, setActiveTab] = useState<string>(pathname);

  // Close aside after route changes
  useEffect(() => {
    if (activeTab !== "More") {
      setShowAside(false);
      setActiveTab(pathname);
    }
  }, [pathname, activeTab]);

  const handleNavClick = (href: string) => {
    setActiveTab(href); // highlight immediately
    router.push(href); // trigger navigation
    // aside closes automatically when pathname updates (see useEffect)
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      {/* Background with blur and gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent" />
      </div>

      {/* Navigation items */}
      <div className="relative flex justify-around items-center px-3 py-1">
        {mobileNavItems.map((item) => {
          const isActive = activeTab === item.label || activeTab === item.href;

          if (item.label === "More") {
            return (
              <div
                key={item.label}
                className="relative flex-1 flex justify-center">
                <button
                  onClick={() => {
                    setShowAside(true);
                    setActiveTab("More");
                  }}
                  className="relative flex flex-col items-center justify-center text-xs py-1 px-3 rounded-2xl">
                  <Image
                    src={isActive ? item.activeIcon : item.icon}
                    alt={item.label}
                    className={`transition-all w-8 h-auto duration-200 ${
                      isActive
                        ? "opacity-100 filter brightness-110"
                        : "opacity-60"
                    }`}
                  />
                  <span
                    className={`mt-1 ${
                      isActive ? "text-red-500 font-semibold" : "text-[#737373]"
                    }`}>
                    {item.label}
                  </span>
                </button>
              </div>
            );
          }

          return (
            <div
              key={item.label}
              className="relative flex-1 flex justify-center">
              <button
                onClick={() => handleNavClick(item.href)}
                className="relative flex flex-col items-center justify-center text-xs py-2 px-3 rounded-2xl">
                <Image
                  src={isActive ? item.activeIcon : item.icon}
                  alt={item.label}
                  className={`transition-all w-8 h-auto duration-200 ${
                    isActive
                      ? "opacity-100 filter brightness-110"
                      : "opacity-60"
                  }`}
                />
                <span
                  className={`mt-1 max-w-[4rem] truncate text-center leading-tight ${
                    isActive
                      ? "text-transparent bg-gradient-to-r from-[#FF6600] to-[#FF0000] bg-clip-text font-semibold"
                      : "text-[#737373]"
                  }`}>
                  {item.label}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Aside component */}
      <AsideMenu isOpen={showAside} onClose={() => setShowAside(false)} />

      {/* Safe area */}
      <div className="h-safe-area-inset-bottom bg-neutral-900/95 backdrop-blur-xl" />
    </nav>
  );
}

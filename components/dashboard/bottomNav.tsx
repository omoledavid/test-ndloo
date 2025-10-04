"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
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
  {
    label: "More",
    href: "/dashboard/more",
    icon: more,
    activeIcon: activeMore,
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>(pathname);

  useEffect(() => {
    setActiveTab(pathname);
  }, [pathname]);

  const handleNavClick = (href: string) => {
    setActiveTab(href);
    router.push(href);
  };

  // Check if route matches /dashboard/live/[id]
  if (/^\/dashboard\/live\/[^/]+$/.test(pathname)) {
    return null;
  }

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg">
      {/* Gradient overlay for visual depth */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

      {/* Navigation items */}
      <div className="relative flex justify-around items-center px-2 py-2 bg-white/95 backdrop-blur-sm">
        {mobileNavItems.map((item) => {
          const isActive = activeTab === item.href;
          return (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="flex flex-col items-center justify-center flex-1 py-2 px-1 min-w-0 transition-all duration-200 active:scale-95">
              <div
                className={`transition-all duration-200 ${
                  isActive ? "scale-110" : "scale-100"
                }`}>
                <Image
                  src={isActive ? item.activeIcon : item.icon}
                  alt={item.label}
                  width={28}
                  height={28}
                  className={`transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`}
                />
              </div>
              <span
                className={`mt-1 text-[10px] leading-tight truncate max-w-full transition-all duration-200 ${
                  isActive
                    ? "text-transparent bg-gradient-to-r from-[#FF6600] to-[#FF0000] bg-clip-text font-semibold"
                    : "text-[#737373] font-medium"
                }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Safe area for devices with notches/home indicators */}
      <div className="h-[env(safe-area-inset-bottom)] bg-white" />
    </nav>
  );
}

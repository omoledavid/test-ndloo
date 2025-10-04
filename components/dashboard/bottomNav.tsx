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
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden h-20 bg-white">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent" />
      </div>

      <div className="relative flex justify-around items-center px-3 py-1">
        {mobileNavItems.map((item) => {
          const isActive = activeTab === item.href;

          return (
            <div
              key={item.label}
              className="relative flex-1 flex justify-center"
            >
              <button
                onClick={() => handleNavClick(item.href)}
                className="relative flex flex-col items-center justify-center text-xs py-2 px-3 rounded-2xl"
              >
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
                  }`}
                >
                  {item.label}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      <div className="h-safe-area-inset-bottom bg-neutral-900/95 backdrop-blur-xl" />
    </nav>
  );
}

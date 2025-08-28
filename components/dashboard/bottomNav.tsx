/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AsideMenu from "./asideMenu";
import matches from "@/public/icons/lovely.svg";
import messages from "@/public/icons/messages.svg";
import mycircle from "@/public/icons/heart.svg";
import more from "@/public/icons/more.svg";
import golive from "@/public/icons/video-play.svg";
const mobileNavItems = [
  { label: "Matches", href: "/dashboard", icon: matches },
  { label: "Go live", href: "/dashboard/live", icon: golive },
  {
    label: "Messages",
    href: "/dashboard/messages",
    icon: messages,
  },
  { label: "My Circle", href: "/dashboard/circles", icon: mycircle },
  { label: "More", href: "/dashboard/more", icon: more },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const [showAside, setShowAside] = useState(false);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden">
      {/* Background with blur and gradient */}
      <div className="absolute inset-0 bg-neutral-900/95 backdrop-blur-xl border-t border-neutral-800/50">
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/50 to-transparent" />
      </div>

      {/* Navigation items */}
      <div className="relative flex justify-around items-center h-16 px-2">
        {mobileNavItems.map((item) => {
          const isActive = pathname === item.href;

          if (item.label === "More") {
            return (
              <div
                key={item.label}
                className="relative flex-1 flex justify-center">
                <button
                  onClick={() => setShowAside(true)}
                  className="relative flex flex-col items-center justify-center text-xs py-2 px-3 rounded-2xl">
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={24}
                    height={24}
                    className={`transition-all duration-200 ${
                      isActive
                        ? "opacity-100 filter brightness-110"
                        : "opacity-60"
                    }`}
                  />
                  <span
                    className={`mt-1 ${
                      isActive ? "text-white font-semibold" : "text-gray-400"
                    }`}>
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full" />
                  )}
                </button>
              </div>
            );
          }

          return (
            <div
              key={item.label}
              className="relative flex-1 flex justify-center">
              <Link
                href={item.href}
                className="relative flex flex-col items-center justify-center text-xs py-2 px-3 rounded-2xl">
                <Image
                  src={item.icon}
                  alt={item.label}
                  width={24}
                  height={24}
                  className={`transition-all duration-200 ${
                    isActive
                      ? "opacity-100 filter brightness-110"
                      : "opacity-60"
                  }`}
                />
                <span
                  className={`mt-1 ${
                    isActive ? "text-white font-semibold" : "text-gray-400"
                  }`}>
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full" />
                )}
              </Link>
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

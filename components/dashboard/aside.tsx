"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/public/images/ndlooWhite.svg";
import heart from "@/public/icons/heart.svg";
import diamond from "@/public/icons/diamonds.svg";
import wallet from "@/public/icons/wallet-money.svg";
import matches from "@/public/icons/lovely.svg";
import logoutIcon from "@/public/icons/logout.svg";
import goLive from "@/public/icons/video-play.svg";
import settings from "@/public/icons/setting.svg";
import messages from "@/public/icons/messages.svg";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";

function Aside() {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const { token } = useAuthStore();

  const menuItems = [
    { label: "My matches", icon: matches, path: "/dashboard/matches" },
    { label: "Go live", icon: goLive, path: "/dashboard/live" },
    { label: "Messages", icon: messages, path: "/dashboard/messages" },
    { label: "My Circles", icon: heart, path: "/dashboard/circles" },
    { label: "Wallet", icon: wallet, path: "/dashboard/wallet" },
    // { label: "Upgrade", icon: diamond, path: "/dashboard/upgrade" },
    { label: "Settings", icon: settings, path: "/dashboard/settings" },
  ];

  useEffect(() => {
    if (pathname === "/logout") {
      logout();
      router.replace("/");
    }
  }, [pathname, logout, router]);

  useEffect(() => {
    if (!token) {
      router.replace("/login");
    }
  }, [token, router]);

  // Check if route matches /dashboard/live/[id]
  if (/^\/dashboard\/live\/[^/]+$/.test(pathname)) {
    return null;
  }

  return (
    <aside
      className="
        hidden md:flex fixed left-0 top-0 h-screen
        w-[18%] lg:w-[16%] xl:w-[14%]
        max-h-screen flex-col justify-between
        bg-[url('/images/asideBg.svg')] bg-center bg-no-repeat bg-cover
        text-white shadow-md z-40
      ">
      {/* Top: Logo + Menu */}
      <div>
        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/10">
          <Image
            src={logo}
            alt="Logo"
            width={140}
            height={40}
            priority
            className="mx-auto lg:mx-0"
          />
        </div>

        {/* Menu */}
        <nav className="flex flex-col px-3 py-6 space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.path;

            return (
              <Link
                key={item.label}
                href={item.path}
                className={`
                  flex items-center gap-3 rounded-xl px-3 py-3 transition-all duration-200
                  ${
                    isActive
                      ? "bg-white/20 text-white font-semibold"
                      : "hover:bg-white/10 hover:translate-x-1"

                  }
                `}>

                <Image
                  src={item.icon}
                  alt={item.label}
                  width={20}
                  height={20}
                />
                <span className="text-sm lg:text-[15px]">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom: Logout */}
      <div className="px-3 py-6 border-t border-white/10">
        <button
          onClick={() => {
            logout();
            router.replace("/login");
          }}

          className="
            flex items-center gap-3 rounded-xl cursor-pointer px-3 py-3 w-full
            text-left transition-all duration-200 hover:bg-red-500/20 hover:text-red-300
          ">

          <Image src={logoutIcon} alt="Log out" width={20} height={20} />
          <span className="text-sm lg:text-[15px]">Log out</span>
        </button>
      </div>
    </aside>
  );
}

export default Aside;

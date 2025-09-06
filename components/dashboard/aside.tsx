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
    { label: "My matches", icon: matches, path: "/dashboard" },
    { label: "Go live", icon: goLive, path: "/dashboard/live" },
    { label: "Messages", icon: messages, path: "/dashboard/messages" },
    { label: "My Circles", icon: heart, path: "/dashboard/circles" },
    { label: "Wallet", icon: wallet, path: "/dashboard/wallet" },
    { label: "Upgrade", icon: diamond, path: "/dashboard/upgrade" },
    { label: "Settings", icon: settings, path: "/dashboard/settings" },
    { label: "Log out", icon: logoutIcon, path: "/" },
  ];

  // Auto-run logout if user visits /logout directly
  useEffect(() => {
    if (pathname === "/logout") {
      logout();
      router.replace("/"); // redirect to homepage (or login)
    }
  }, [pathname, logout, router]);

  useEffect(() => {
    if (!token) {
      router.replace("/login");
    }
  }, [token, router]);

  return (
    <div className="h-screen w-[20%] hidden bg-[url('/images/asideBg.svg')] bg-center bg-no-repeat bg-cover text-white md:flex flex-col py-6">
      {/* Logo */}
      <div className="px-6 mb-5">
        <Image src={logo} alt="Logo" width={120} height={40} />
      </div>

      {/* Menu */}
      <nav className="flex flex-col space-y-4 px-4 flex-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;

          if (item.path === "/logout") {
            return (
              <button
                key={item.label}
                onClick={() => {
                  logout();
                  router.replace("/login"); // redirect after logout
                }}
                className={`flex items-center space-x-3 rounded-xl px-3 py-2 transition-colors text-left ${
                  isActive ? "bg-white/20 text-white" : "hover:bg-white/10"
                }`}>
                <Image src={item.icon} alt={item.label} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.path}
              className={`flex items-center space-x-3 rounded-xl px-3 py-2 transition-colors ${
                isActive ? "bg-white/20 text-white" : "hover:bg-white/10"
              }`}>
              <Image src={item.icon} alt={item.label} />
              <span className="text-sm font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export default Aside;

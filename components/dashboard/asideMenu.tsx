"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import Image from "next/image";
import ProfileProgressCard from "../common/profileProgressCard";

// icons
import walletIcon from "@/public/icons/wallet-money.svg";
import logOutIcon from "@/public/icons/logout.svg";
import settingsIcon from "@/public/icons/setting.svg";
import { ArrowRight } from "lucide-react";
export default function AsideMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const navItems = [
    { label: "Wallet", href: "/dashboard/wallet", icon: walletIcon },
    { label: "Settings", href: "/dashboard/settings", icon: settingsIcon },
    { label: "Logout", href: "/", icon: logOutIcon },
  ];

  useEffect(() => {
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  const handleNavClick = async (item: (typeof navItems)[number]) => {
    if (item.label === "Logout") {
      await logout();
      onClose();
      router.push("/");
    } else {
      router.push(item.href);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay that stops above bottom nav */}
      <div
        className="fixed top-0 left-0 w-full h-[calc(100%-4rem)] bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className="fixed top-0 left-0 w-full h-[calc(100%-4rem)] bg-white z-50 text-black flex flex-col">
        {/* Top section */}
        <div className="p-4">
          <ProfileProgressCard onClose={onClose} />
        </div>

        {/* Nav items (fills remaining height) */}
        <div className="flex-1 flex flex-col justify-between p-6">
          <ul className="space-y-6">
            {navItems.slice(0, -1).map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => handleNavClick(item)}
                  className="flex items-center gap-3 w-full text-left hover:text-red-400 transition">
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                  <span>{item.label}</span>
                </button>
              </li>
            ))}
          </ul>

          {/* Logout stays pinned to bottom */}
          <div className="pt-6 border-t border-gray-200">
            <button
              onClick={() => handleNavClick(navItems[navItems.length - 1])}
              className="flex items-center gap-3 w-full text-left text-[#FF0000] hover:text-[#FF0000] transition">
              <Image
                src={logOutIcon}
                alt="Logout"
                width={20}
                height={20}
                className="w-5 h-5"
              />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

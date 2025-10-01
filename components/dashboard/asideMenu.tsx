"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import Image from "next/image";
import ProfileProgressCard from "../common/profileProgressCard";

// icons
import walletIcon from "@/public/icons/wallet-colored.svg";
import logOutIcon from "@/public/icons/logout-colored.svg";
import settingsIcon from "@/public/icons/setting-colored.svg";
import lock from "@/public/icons/lock-colored.svg";
import boost from "@/public/icons/boost-colored.svg";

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
    {
      label: "Boost Profile",
      href: "/dashboard/boost",
      icon: boost,
      disabled: true,
    },
    { label: "Settings", href: "/dashboard/settings", icon: settingsIcon },
    {
      label: "Change Password",
      href: "/change-password",
      icon: lock,
    },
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
    if (item.disabled) return; // prevent navigation for disabled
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
      {/* Overlay */}
      <div
        className="fixed top-0 left-0 w-full h-[calc(100%-4rem)] bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className="fixed top-0 left-0 w-full h-[calc(100%-4rem)] bg-white z-50 text-black flex flex-col">
        {/* Top section */}
        <div className="p-4">
          <ProfileProgressCard />
        </div>

        {/* Nav items */}
        <div className="flex-1 flex flex-col justify-between p-6">
          <ul className="space-y-6">
            {navItems.slice(0, -1).map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => handleNavClick(item)}
                  disabled={item.disabled}
                  className={`flex items-center gap-3 w-full text-left transition relative ${
                    item.disabled
                      ? " cursor-not-allowed"
                      : "hover:text-red-400"
                  }`}>
                  <Image
                    src={item.icon}
                    alt={item.label}
                    width={20}
                    height={20}
                    className="w-5 h-5"
                  />
                  <span>{item.label}</span>

                  {item.disabled && (
                    <span className="ml-auto text-xs bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white px-3 py-2 rounded-md">
                      Coming Soon
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* Logout pinned bottom */}
          <div className="pt-6 border-t border-gray-200">
            <button
              onClick={() => handleNavClick(navItems[navItems.length - 1])}
              className="flex items-center gap-3 w-full text-left text-[#FF6600] hover:text-[#FF0000] transition">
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

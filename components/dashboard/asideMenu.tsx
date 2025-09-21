"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { X } from "lucide-react";
import Image from "next/image";
import ProfileProgressCard from "../common/profileProgressCard";

// icons
import walletIcon from "@/public/icons/wallet-money.svg";
import logOutIcon from "@/public/icons/logout.svg";
import upgradeIcon from "@/public/icons/diamonds.svg";
import settingsIcon from "@/public/icons/setting.svg";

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
    { label: "Upgrade", href: "/dashboard/upgrade", icon: upgradeIcon },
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
      <aside className="fixed top-0 left-0 w-full h-[calc(100%-4rem)] bg-[url('/images/asideBg.svg')] bg-center bg-no-repeat bg-cover bg-black z-50 p-4 text-white shadow-lg">
        <ProfileProgressCard />

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close sidebar"
          className="absolute top-6 right-3 p-1 rounded hover:bg-white/10">
          <X size={20} />
        </button>

        {/* Navigation */}
        <ul className="space-y-4 mt-4">
          {navItems.map((item) => (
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
      </aside>
    </>
  );
}

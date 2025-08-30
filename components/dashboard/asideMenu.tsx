"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import axios from "axios";
import { X } from "lucide-react";
import MatchesHeader from "@/components/dashboard/matches/header";

interface UserProfile {
  firstname: string;
  lastname: string;
  avatar: string;
}

export default function AsideMenu({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  const navItems = [
    { label: "My Matches", href: "/dashboard" },
    { label: "Explore", href: "/dashboard/explore" },
    { label: "Messages", href: "/dashboard/messages" },
    { label: "My Likes", href: "/dashboard/likes" },
    { label: "Gifts", href: "/dashboard/gifts" },
    { label: "Who Likes Me", href: "/dashboard/who-liked-me" },
    { label: "Dislikes", href: "/dashboard/dislikes" },
    { label: "Blocked Users", href: "/dashboard/blocked-users" },
    { label: "Wallet", href: "/dashboard/wallet" },
    { label: "Settings", href: "/dashboard/settings" },
    { label: "Logout", href: "/" },
  ];

  useEffect(() => {
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);

  // useEffect(() => {
  //   if (!token || !user?.id) return;

  //   axios
  //     .get(`https://api.ndloo.com/api/profile/${user.id}`, {
  //       headers: {
  //         "Content-Type": "application/json",
  //         Accept: "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //     })
  //     .then((res) => {
  //       const data = res.data?.data?.profile;
  //       if (data) {
  //         setProfile({
  //           firstname: data.firstname,
  //           lastname: data.lastname,
  //           avatar: data.avatar,
  //         });
  //       }
  //     })
  //     .catch((err) => console.error("Failed to fetch profile:", err));
  // }, [token, user?.id]);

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
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Sidebar */}
      <aside className="fixed top-0 left-0 w-72 h-full bg-neutral-900 z-50 p-4 text-white shadow-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close sidebar"
          className="absolute top-6 right-3 p-1 rounded hover:bg-white/10">
          <X size={20} />
        </button>

        {/* Profile Header */}
        {/* {profile && <ProfileHeader onClose={onClose} />} */}

        {/* Navigation */}
        <ul className="space-y-4 mt-2">
          {navItems.map((item) => (
            <li key={item.label}>
              <button
                onClick={() => handleNavClick(item)}
                className="w-full text-left hover:text-red-400">
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </>
  );
}

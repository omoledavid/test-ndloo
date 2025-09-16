"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import { X } from "lucide-react";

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
    { label: "My Matches", href: "/dashboard/matches" },
    { label: "Messages", href: "/dashboard/messages" },
    { label: "Go Live", href: "/dashboard/live" },
    { label: "My Circle", href: "/dashboard/circles" },
    { label: "Wallet", href: "/dashboard/wallet" },
    { label: "Upgrade", href: "/dashboard/upgrade" },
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

  // console.log("navitems", navItems);

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

      {/* Sidebar */}
      <aside className="fixed top-0 left-0 w-72 h-full bg-[url('/images/asideBg.svg')] bg-center bg-no-repeat bg-cover bg-neutral-900 z-50 p-4 text-white shadow-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close sidebar"
          className="absolute top-6 right-3 p-1 rounded hover:bg-white/10">
          <X size={20} />
        </button>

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

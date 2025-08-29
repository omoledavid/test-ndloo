"use client";

import Aside from "@/components/dashboard/aside";
import { MobileBottomNav } from "@/components/dashboard/bottomNav";
import MatchesHeader from "@/components/dashboard/matches/header";
// import { useAutoLogout } from "@/hooks/useAutoLogout";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // useAutoLogout();

  return (
    <div className="bg-white h-screen overflow-hidden flex">
      <Aside />
      <div className="w-full">
        <MatchesHeader />

        <div className="md:flex md:py-6 justify-center h-full">{children}</div>
        <MobileBottomNav />
      </div>
    </div>
  );
}

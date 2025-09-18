"use client";

import Aside from "@/components/dashboard/aside";
import { MobileBottomNav } from "@/components/dashboard/bottomNav";
import Header from "@/components/common/header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white h-[100dvh] flex overflow-hidden">
      {/* Sidebar (desktop only) */}
      <Aside />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-[18%] relative">
        {/* Header (fixed at top) */}
        <div className="absolute top-0 z-20 bg-white border-b border-gray-300 w-full">
          <Header />
        </div>

        {/* Page Content (with spacing for header + bottom nav) */}
        <main className="flex-1 flex flex-col justify-center pt-14 pb-20 px-3 md:px-8 overflow-hidden">
          <div className="flex-1 overflow-y-auto">{children}</div>
        </main>

        {/* Mobile Bottom Nav (already fixed inside component) */}
        <MobileBottomNav />
      </div>
    </div>
  );
}

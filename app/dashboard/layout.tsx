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
    <div className="bg-white h-[100dvh] max-h-[100dvh] flex overflow-hidden">
      {/* Sidebar (desktop only) */}
      <Aside />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-[18%] relative overflow-hidden">
        {/* Header */}
        <div className="absolute top-0 z-20 bg-white border-b border-gray-300 w-full">
          <Header />
        </div>

        {/* Page Content (scroll only here) */}
        <main className="flex-1 flex px-4 md:px-8 py-4 overflow-hidden">
          <div className="w-full h-full bg-red-700 overflow-y-auto">{children}</div>
        </main>

        {/* Mobile Bottom Nav */}
        <div className="md:hidden absolute bottom-0 z-20 h-[10%] w-full bg-white border-t border-gray-300">
          <MobileBottomNav />
        </div>
      </div>
    </div>
  );
}

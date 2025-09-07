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
    <div className="bg-white min-h-screen flex">
      {/* Sidebar (desktop only) */}
      <Aside />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-[18%]">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-white shadow-sm">
          <Header />
        </div>

        {/* Page Content (fills remaining height) */}
        <main className="flex-1 flex px-4 md:px-8 py-4 overflow-hidden">
          {children}
        </main>

        {/* Mobile Bottom Nav */}
        <div className="md:hidden sticky bottom-0 z-20 w-full bg-white">
          <MobileBottomNav />
        </div>
      </div>
    </div>
  );
}

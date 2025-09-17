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
    <div className="bg-white max-h-screen flex">
      {/* Sidebar (desktop only) */}
      <Aside />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-[18%] relative">
        {/* Sticky Header */}
        <div className="absolute top-0 z-20 bg-white border-b border-gray-300 w-full">
          <Header />
        </div>

        {/* Page Content (fills remaining height) */}
        <main className="flex-1 flex px-4 md:px-8 py-4 overflow-hidden">
          {children}
        </main>

        {/* Mobile Bottom Nav */}
        <div className="md:hidden absolute bottom-0 z-20 h-[10%] w-full bg-white border-t border-gray-300"></div>
      </div>
    </div>
  );
}

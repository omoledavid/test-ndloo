"use client";

import Aside from "@/components/dashboard/aside";
import { MobileBottomNav } from "@/components/dashboard/bottomNav";
import Header from "@/components/common/header";
import { SocketProvider } from "@/hooks/useSocket";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

    <div className=" h-[100dvh] flex overflow-hidden">
      {/* Sidebar (desktop only) */}
      <div className="hidden md:block md:w-[18%] lg:w-[16%] xl:w-[14%]">
        <Aside />
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-white flex flex-col relative">
        {/* Header */}
        <div className="absolute md:sticky md:top-0 md:z-30  bg-white w-full z-20">
          <Header />
        </div>

        {/* Page Content */}
        <main className="flex-1 flex flex-col pt-10 md:pt-10 pb-10 md:pb-6   lg:px-12 overflow-hidden">
          <div className="flex-1 overflow-y-auto w-full mx-auto">
            {children}
          </div>
        </main>

        {/* Mobile Bottom Nav */}
        <div className="md:hidden">

    <SocketProvider>
      <div className="bg-white h-[100dvh] flex overflow-hidden">
        {/* Sidebar (desktop only) */}
        <Aside />

        {/* Main Content */}
        <div className="flex-1 flex flex-col md:ml-[18%] relative">
          {/* Header (fixed at top) */}
          <div className="absolute top-0 z-20 bg-white w-full">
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
    </SocketProvider>
  );
}

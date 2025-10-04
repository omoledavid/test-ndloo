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
    <SocketProvider>
      <div className="flex h-[100dvh] overflow-hidden">
        {/* Sidebar (desktop only) */}
        <aside className="hidden md:block md:w-[18%] lg:w-[16%] xl:w-[14%] border-r border-gray-100">
          <Aside />
        </aside>

        {/* Main Area */}
        <div className="flex-1 flex flex-col bg-white relative">
          {/* Header */}
          <Header />

          {/* Scrollable Content */}
          <main
            className="
              flex-1 overflow-y-auto 
              px-4 md:px-8 lg:px-12 
              pt-[80px] md:pt-[30px]  /* space for header */
              pb-[140px] md:pb-6      /* space for mobile nav */
            ">
            {children}
          </main>

          {/* Mobile Bottom Nav */}
          <div className="md:hidden mt-2 fixed bottom-0 left-0 right-0 z-50">
            <MobileBottomNav />
          </div>
        </div>
      </div>
    </SocketProvider>
  );
}

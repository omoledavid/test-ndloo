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
      <div className="flex h-[100dvh] w-full overflow-hidden bg-white">
        {/* Sidebar (desktop only) */}
        <aside className="hidden md:block md:w-[18%] lg:w-[16%] xl:w-[14%] border-r border-gray-100 flex-shrink-0">
          <Aside />
        </aside>

        {/* Main Area */}
        <div className="flex-1 flex flex-col min-w-0 relative">
          {/* Header - Fixed positioning with proper z-index */}
          <div className="sticky top-0 z-40 bg-blue-700">
            <Header />
          </div>

          {/* Scrollable Content */}
          <main className="flex-1 relative overflow-y-auto overflow-x-hidden px-4 md:px-8 lg:px-12 py-4 md:py-6 pb-24 md:pb-6">
            {children}
          </main>

          {/* Mobile Bottom Nav - Fixed at bottom */}
          <MobileBottomNav />
        </div>
      </div>
    </SocketProvider>
  );
}

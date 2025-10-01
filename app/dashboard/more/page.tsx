"use client";

import AsideMenu from "@/components/dashboard/asideMenu";

export default function MorePage() {
  return (
    <div className="relative h-full w-full">
      {/* Full overlay menu covering header + content */}
      <AsideMenu isOpen={true} onClose={() => {}} />
    </div>
  );
}

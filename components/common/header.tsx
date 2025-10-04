// Header.tsx
"use client";
import Image from "next/image";
import filter from "@/public/images/filter.svg";
import profile from "@/public/images/profile.svg";
import ndlooGradient from "@/public/images/ndlooGradient.svg";
import { usePathname } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";

function Header() {
  const pathname = usePathname();
  // Extract last path segment for page title
  const currentPage = pathname.split("/").filter(Boolean).pop() || "matches";
  const title = currentPage.charAt(0).toUpperCase() + currentPage.slice(1);
  const { user } = useAuthStore();
  const profileImage = user?.attribute?.profile_image || profile;

  // Check if route matches /dashboard/live/[id]
  if (/^\/dashboard\/live\/[^/]+$/.test(pathname)) {
    return null;
  }

  return (
    <>
      {/* Desktop / Tablet Header */}
      <div className="hidden md:flex items-center justify-between px-8 lg:px-12 py-4 lg:py-5 w-full bg-white border-b border-[#E5E5E5]">
        {/* Left Section */}
        <div className="flex-1 min-w-0">
          <h2 className="text-lg lg:text-xl font-semibold text-[#000000] flex items-center gap-1">
            My {title}
            <span role="img" aria-label="heart-eyes">
              😍
            </span>
          </h2>
          <p className="text-sm lg:text-base text-[#191919] font-light mt-1">
            {title === "Matches"
              ? "Let's catch someone special today?"
              : title === "Circles"
              ? "Let's see the beauties in your circles"
              : `Welcome to your ${title} page`}
          </p>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4 lg:gap-5 flex-shrink-0 ml-4">
          <button
            className="transition-opacity hover:opacity-70"
            aria-label="Filter">
            <Image
              src={filter}
              width={24}
              height={24}
              alt="filter"
              className="w-5 h-5 lg:w-6 lg:h-6"
            />
          </button>
          <button
            className="relative h-11 w-11 lg:h-12 lg:w-12 rounded-full overflow-hidden border-2 border-gray-200 shadow-sm hover:shadow-md transition-shadow"
            aria-label="Profile">
            <Image
              src={profileImage}
              alt="profile"
              fill
              sizes="(max-width: 1024px) 44px, 48px"
              className="object-cover"
            />
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 w-full bg-white border-b border-[#E5E5E5]">
        <Image
          src={ndlooGradient}
          alt="logo"
          width={112}
          height={32}
          className="h-8 w-auto cursor-pointer"
          priority
        />
        <button
          className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-gray-200 shadow-sm flex-shrink-0"
          aria-label="Profile">
          <Image
            src={profileImage}
            alt="profile"
            fill
            sizes="40px"
            className="object-cover"
          />
        </button>
      </div>
    </>
  );
}

export default Header;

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
      <div
        className="
          hidden md:flex items-center justify-between
          px-8 lg:px-12 py-5
          w-full bg-white text-[#000000] font-semibold
          border-b border-[#E5E5E5]
          sticky top-0 z-30
        ">
        {/* Left Section */}
        <h2 className="text-lg lg:text-xl font-semibold">
          My {title}
          <span role="img" aria-label="heart-eyes">
            😍
          </span>
          <span className="block text-sm lg:text-base text-[#191919] font-light mt-1">
            {title === "Matches"
              ? "Let's catch someone special today?"
              : title === "Circles"
              ? "Let's see the beauties in your circles"
              : `Welcome to your ${title} page`}

          </span>
        </h2>

        {/* Right Icons */}
        <div className="flex items-center gap-5">
          <Image
            src={filter}
            width={26}
            height={26}
            alt="filter"
            className="cursor-pointer hover:opacity-70 transition"
          />
          <div className="relative h-12 w-12 lg:h-16 lg:w-16 rounded-full overflow-hidden border border-gray-200 shadow-sm">
            <Image
              src={profileImage}
              alt="profile"
              fill
              priority
              sizes="(max-width: 768px) 48px, (max-width: 1024px) 64px, 80px"
              className="cursor-pointer object-cover"
            />
          </div>
        </div>
      </div>

      {/* Mobile Header */}
      <div
        className="
          md:hidden flex items-center justify-between
          px-4 py-3 w-full bg-white border-b border-[#E5E5E5]
          sticky top-0 z-30
        ">
        <Image
          src={ndlooGradient}
          alt="logo"
          className="w-28 h-auto cursor-pointer"
        />
        <div className="relative h-12 w-12 rounded-full overflow-hidden border border-gray-200 shadow-sm">
          <Image
            src={profileImage}
            alt="profile"
            fill
            sizes="48px"
            className="cursor-pointer object-cover"
          />
        </div>
      </div>
    </>
  );
}

export default Header;

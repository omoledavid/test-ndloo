import Image from "next/image";
import filter from "@/public/images/filter.svg";
import profile from "@/public/images/profile.svg";

function MatchesHeader() {
  return (
    <>
      {/* Desktop / Tablet Header */}
      <div className="hidden md:flex items-center justify-between px-6 py-5 w-full bg-white text-[#000000] font-semibold border-b border-[#D1D1D1]">
        {/* Left Section */}
        <h2 className="text-lg lg:text-xl">
          Matches{" "}
          <span role="img" aria-label="heart-eyes">
            😍
          </span>
          <span className="block text-sm lg:text-base text-[#191919] font-light">
            Lets catch someone special today?
          </span>
        </h2>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <Image
            src={filter}
            width={24}
            height={24}
            alt="filter"
            className="cursor-pointer"
          />
          <Image
            src={profile}
            width={32}
            height={32}
            alt="profile"
            className="cursor-pointer rounded-full"
          />
        </div>
      </div>

      {/* Mobile Header */}
      <div className="flex md:hidden items-center  py-4 px-2 w-full bg-black ">
        <Image
          src="/images/ndlooWhite.svg"
          alt="logo"
          width={120}
          height={40}
          className="cursor-pointer"
        />
      </div>
    </>
  );
}

export default MatchesHeader;

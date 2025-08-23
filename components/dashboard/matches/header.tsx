import Image from "next/image";
import filter from "@/public/images/filter.svg";
import profile from "@/public/images/profile.svg";
function MatchesHeader() {
  return (
    <div className=" items-center hidden md:flex justify-between px-6 py-5 w-full bg-white text-[#000000] font-semibold border-[#D1D1D1] border-b ">
      <h2>
        Matches &#128525;
        <span className="block text-[#191919] font-light">
          Lets catch someone special today?
        </span>
      </h2>

      <div className="flex items-center gap-3 ">
        <Image
          src={filter}
          width={25}
          alt="filter"
          className="cursor-pointer"
        />
        <Image src={profile} alt="profile" className="cursor-pointer" />
      </div>
    </div>
  );
}

export default MatchesHeader;

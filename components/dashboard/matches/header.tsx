import Image from "next/image";
import filter from "@/public/images/filter.svg";
import profile from "@/public/images/profile.svg";
function MatchesHeader() {
  return (
    <div className="flex items-center justify-between px-6 py-3 w-full bg-white text-[#000000] font-semibold">
      <h2>Welcome to Matches Virtue &#128525;</h2>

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

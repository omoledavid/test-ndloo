import search from "@/public/icons/search.svg";
import filter from "@/public/icons/filter.svg";
import Image from "next/image";

function SearchAndFilter() {
  return (
    <div className="md:hidden bg-black py-3 px-3 w-full flex justify-between items-center ">
      <h1>My circle</h1>

      <div className="flex gap-3" >
        <Image src={search} alt="search" width={20} height={20} className="cursor-pointer" />
        <Image src={filter} alt="filter" width={20} height={20} className="cursor-pointer" />
      </div>
    </div>
  );
}

export default SearchAndFilter;

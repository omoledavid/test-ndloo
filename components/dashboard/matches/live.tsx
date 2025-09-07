"use client";
import Image from "next/image";
export default function LiveStream() {
  return (
    <div className=" flex-1 relative h-40 w-full max-w-lg mx-auto  bg-black rounded-2xl overflow-hidden shadow-lg">
      {/* Play button in the center */}
      <button className="absolute inset-0 flex items-center cursor-pointer justify-center">
        <div className="w-16 h-16 flex items-center justify-center rounded-full backdrop-blur-sm transition">
          <Image
            src="/icons/play.svg"
            alt="User"
            width={40}
            height={40}
            className=" rounded-full border-2 border-white shadow-md"
          />
        </div>
      </button>

      {/* User profile at the bottom */}
      <div className="absolute bottom-3  translate-x-1/2">
        <Image
          src="/images/profile.svg"
          alt="User"
          width={40}
          height={40}
          className=" rounded-full border-2 border-white shadow-md"
        />
      </div>
    </div>
  );
}

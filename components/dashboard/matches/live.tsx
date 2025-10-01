"use client";
import Image from "next/image";

export default function LiveStream() {
  return (
    <div className="relative w-full h-40 md:h-56 bg-black rounded-2xl overflow-hidden shadow-lg ">
      {/* Play button */}
      <button className="absolute inset-0 flex items-center justify-center cursor-pointer">
        <div className="w-16 h-16 flex items-center justify-center rounded-full backdrop-blur-sm hover:scale-105 transition">
          <Image
            src="/icons/play.svg"
            alt="Play"
            width={40}
            height={40}
            className="rounded-full border-2 border-white shadow-md"
          />
        </div>
      </button>

      {/* Profile overlay */}
      <div className="absolute bottom-3 right-3">
        <Image
          src="/images/profile.svg"
          alt="User"
          width={44}
          height={44}
          className="rounded-full border-2 border-white shadow-md"
        />
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import empty from "@/public/icons/empty-state.svg";
import state from "@/public/icons/empty-state-1.svg";
import emptyState from "@/public/icons/empty-state-2.svg";

export default function EmptyState() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const images = [
    { src: empty, alt: "empty state" },
    { src: state, alt: "empty state" },
    { src: emptyState, alt: "empty state" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);

      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
        setIsVisible(true);
      }, 300);
    }, 2500);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="flex flex-col items-center justify-center w-full h-full p-6">
      {/* Scales with parent container */}
      <div className="relative w-full max-w-xs aspect-square">
        <div
          className={`
            relative w-full h-full transition-all duration-500 ease-in-out transform
            ${
              isVisible
                ? "opacity-100 scale-100 rotate-0"
                : "opacity-0 scale-90 rotate-12"
            }
          `}>
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FF6600] to-[#FF0000] rounded-full blur-2xl opacity-30 animate-pulse" />

          {/* Animated icon */}
          <div className="relative z-10 w-full h-full transition-transform duration-300 hover:scale-110 hover:rotate-3 cursor-pointer">
            <Image
              src={images[currentIndex].src}
              alt={images[currentIndex].alt}
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}

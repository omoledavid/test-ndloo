"use client";

import { useOnboarding } from "@/hooks";
import { useEffect } from "react";

export default function OnboardingProgress() {
  const totalSteps = 4;
  const { progress } = useOnboarding();

  useEffect(() => {
    console.log("Progress value:", progress);
  }, [progress]);

  return (
    <div className="w-full flex flex-row gap-1.5 justify-between items-center">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`h-1.5 w-full rounded-xl ${
            index < progress
              ? "bg-gradient-to-r from-[#FF0000] to-[#FF6600]"
              : "bg-[#D0D0D0]"
          }`}
        />
      ))}
    </div>
  );
}

"use client";

import { useOnboarding } from "@/hooks";

export default function OnboardingProgress() {
  const progressArray = Array.from({ length: 4 });

  const { progress } = useOnboarding();

  console.log("Progress Array:", progressArray);
  return (
    <div className="w-full flex flex-row gap-1.5 justify-between items-center">
      {progressArray.map((_, index) => (
        <div
          className={`h-1.5 ${index + 1 === progress ? "bg-linear-to-r from-[#FF0000] to-[#FF6600]" : "bg-[#D0D0D0]"} w-full rounded-xl gap-1.5`}
          key={index}
        />
      ))}
    </div>
  );
}

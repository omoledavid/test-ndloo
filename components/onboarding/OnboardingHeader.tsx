"use client";

import { useOnboarding } from "@/hooks";

const onboardingTexts = [
  {
    title: "What are your intentions?",
    description: "Don't worry — you can change this anytime in your profile",
  },
  {
    title: "Tell us a little about yourself",
    description: "Don't worry — you can change this anytime in your profile",
  },
  {
    title: "Upload at least 3 photos of yourself",
    description: "Don't worry — you can change this anytime in your profile",
  },
  {
    title: "Congratulations!!!!",
    description:
      "Your account has been created and you are ready to find a match",
  },
];

export default function OnboardingHeader() {
  const { progress } = useOnboarding();

  return (
    <div className="py-6">
      <h2 className="text-xl font-semibold text-black lg:text-2xl">
        {onboardingTexts[progress - 1].title}
      </h2>
      <span className="text-xs text-[#3F3F3F] font-normal lg:text-sm">
        {onboardingTexts[progress - 1].description}
      </span>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { useOnboarding } from "@/hooks";
import IntentionsForm from "./IntentionsForm";
import OnboardingHeader from "./OnboardingHeader";
import OnboardingProgress from "./OnboardingProgress";
import DateOfBirthForm from "./DateOfBirthForm";
import AddImageForm from "./AddImageForm";
import Congratulations from "./Congratulations";

export default function OnboardingForm() {
  const { progress } = useOnboarding();
  const [onboarding, setOnboarding] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("onboarding");
    setOnboarding(saved);
    console.log("onboarding", saved);
  }, []);

  return (
    <div className="w-full py-8 lg:px-9 px-6">
      <OnboardingProgress />
      <OnboardingHeader />

      {progress === 1 && <IntentionsForm />}
      {progress === 2 && <DateOfBirthForm />}
      {progress === 3 && <AddImageForm />}
      {progress === 4 && <Congratulations />}
    </div>
  );
}

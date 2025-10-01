"use client";

import { useEffect, useState } from "react";
import { useOnboarding } from "@/hooks";
import IntentionsForm from "./IntentionsForm";
import OnboardingHeader from "./OnboardingHeader";
import OnboardingProgress from "./OnboardingProgress";
import DateOfBirthForm from "./DateOfBirthForm";
import AddImageForm from "./AddImageForm";
import Congratulations from "./Congratulations";
// import axios from "axios";

interface OnboardingData {
  intentions?: string;
  dateOfBirth?: string;
  image?: File | null;
}

export default function OnboardingForm() {
  const { progress, setProgress } = useOnboarding();

  console.log("progress", progress);

  const [onboarding, setOnboarding] = useState<OnboardingData>({
    intentions: "",
    dateOfBirth: "",
    image: null,
  });

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("onboarding");
    if (saved) {
      setOnboarding(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage whenever onboarding changes
  useEffect(() => {
    localStorage.setItem("onboarding", JSON.stringify(onboarding));
  }, [onboarding]);


  return (
    <div className="w-full py-8 lg:px-9 px-6">
      <OnboardingProgress />
      <OnboardingHeader />

      {progress === 1 && <IntentionsForm onNext={() => setProgress(2)} />}

      {progress === 2 && <DateOfBirthForm onNext={() => setProgress(3)} />}

      {progress === 3 && <AddImageForm />}

      {progress === 4 && <Congratulations />}
    </div>
  );
}

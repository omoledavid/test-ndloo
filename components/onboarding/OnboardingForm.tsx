"use client";

import { useEffect, useState } from "react";
import { useOnboarding } from "@/hooks";
import IntentionsForm from "./IntentionsForm";
import OnboardingHeader from "./OnboardingHeader";
import OnboardingProgress from "./OnboardingProgress";
import DateOfBirthForm from "./DateOfBirthForm";
import AddImageForm from "./AddImageForm";
import Congratulations from "./Congratulations";
import axios from "axios";

interface OnboardingData {
  intentions?: string;
  dateOfBirth?: string;
  image?: File | null;
}

export default function OnboardingForm() {
  const { progress, setProgress } = useOnboarding();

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

  const handleSubmit = async () => {
    try {
      const formData = new FormData();
      formData.append("intentions", onboarding.intentions || "");
      formData.append("dateOfBirth", onboarding.dateOfBirth || "");
      if (onboarding.image) {
        formData.append("image", onboarding.image);
      }

      await axios.post("/api/onboarding", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("✅ Onboarding data submitted:", onboarding);
    } catch (error) {
      console.error("❌ Error submitting onboarding data", error);
    }
  };

  return (
    <div className="w-full py-8 lg:px-9 px-6">
      <OnboardingProgress />
      <OnboardingHeader />

      {progress === 1 && (
        <IntentionsForm
          value={onboarding.intentions || ""}
          onChange={(val) =>
            setOnboarding((prev) => ({ ...prev, intentions: val }))
          }
          onNext={() => setProgress(2)}
        />
      )}

      {progress === 2 && (
        <DateOfBirthForm
          value={onboarding.dateOfBirth || ""}
          onChange={(val: string) =>
            setOnboarding((prev) => ({ ...prev, dateOfBirth: val }))
          }
          onNext={() => setProgress(3)}
        />
      )}

      {progress === 3 && (
        <AddImageForm
          value={onboarding.image}
          onChange={(file: File) =>
            setOnboarding((prev) => ({ ...prev, image: file }))
          }
          onNext={() => setProgress(4)}
        />
      )}

      {progress === 4 && (
        <Congratulations onFinish={handleSubmit} data={onboarding} />
      )}
    </div>
  );
}

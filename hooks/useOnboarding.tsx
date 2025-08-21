"use client";

import useOnboardingStore from "@/store/onboardingStore";
import { useState } from "react";
import toast from "react-hot-toast";

const useOnboarding = () => {
  const [loading, setLoading] = useState(false);

  const {
    intention,
    setIntention,
    dob,
    setDob,
    images,
    setImages,
    progress,
    setProgress,
  } = useOnboardingStore();

  const calculateAge = async () => {
    const birthday = new Date(dob);
    const ageDifMs = Date.now() - birthday.getTime();
    const ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const submitForm = async () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Onboarding complete");
    }, 5000);
    return;
  };

  return {
    loading,
    progress,
    intention,
    setIntention,
    setProgress,
    setDob,
    dob,
    images,
    setImages,
    calculateAge,
    submitForm,
  };
};

export default useOnboarding;

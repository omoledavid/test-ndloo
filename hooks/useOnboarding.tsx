"use client";

import useOnboardingStore from "@/store/useOnboardingStore";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import axios from "axios";
import { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

const useOnboarding = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const {
    intention,
    setIntention,
    dob,
    setDob,
    images,
    setImages,
    progress,
    setProgress,
    gender,
    setGender,
  } = useOnboardingStore();

  const { token, user } = useAuthStore();

  const calculateAge = () => {
    if (!dob) return null;
    const birthday = new Date(dob);
    const ageDifMs = Date.now() - birthday.getTime();
    const ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const submitForm = async () => {
    if (!dob || !gender || !intention) {
      toast.error("Missing required onboarding fields");
      return;
    }

    console.log("user first name", user);

    setLoading(true);
    try {
      const formData = new FormData();
      // formData.append("firstname", user?.attribute?.firstname || "");
      formData.append("dob", dob);
      formData.append("sex", gender);
      formData.append("intention", intention);

      // attach images if any
      images.forEach((img, idx) => {
        formData.append(`images[${idx}]`, img);
      });

      for (const [key, val] of formData.entries()) {
        console.log(`${key}:`, val);
      }

      const res = await axios.post(
        "https://dev-api.ndloo.com/api/v1/user/profile",
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // console.log("response ", res);

      toast.success("Onboarding complete");
      return true;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      const msg =
        err.response?.data?.message || "Failed to update profile. Try again.";
      toast.error(msg);
      console.error("Profile update error:", err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    progress,
    intention,
    setIntention,
    dob,
    setDob,
    images,
    setImages,
    gender,
    setGender,
    setProgress,
    calculateAge,
    submitForm,
  };
};

export default useOnboarding;

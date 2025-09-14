"use client";

import { useRouter } from "next/navigation";
import { Button } from "../common";
import { useAuthStore } from "@/store/useAuthStore"; // assuming you keep token here
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function Congratulations() {
  const router = useRouter();
  const { token } = useAuthStore(); // ⬅️ adjust if stored differently
  const [submitting, setSubmitting] = useState(false);

  const handleFinish = async () => {
    try {
      setSubmitting(true);

      // 1. Load onboarding data from localStorage
      const saved = localStorage.getItem("onboarding");
      if (!saved) {
        toast.error("No onboarding data found.");
        return;
      }
      const onboarding = JSON.parse(saved);

      // 2. Prepare form data
      const formData = new FormData();
      if (onboarding.intentions)
        formData.append("intention", onboarding.intentions);
      if (onboarding.dateOfBirth)
        formData.append("dob", onboarding.dateOfBirth);
      if (onboarding.image) formData.append("images", onboarding.image);

      // 3. Send request
      const res = await axios.post(
        "https://dev-api.ndloo.com/api/v1/user/profile",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      console.log("response from onboarding:", res);

      toast.success("Profile updated successfully! onboarding passed ");

      // 4. Navigate to dashboard
      router.push("/dashboard/matches");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      <video
        src="/videos/success.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-64 h-64 object-contain"
      />
      <Button onClick={handleFinish} disabled={submitting} className="w-full">
        {submitting ? "Saving..." : "Continue to Dashboard"}
      </Button>
    </div>
  );
}

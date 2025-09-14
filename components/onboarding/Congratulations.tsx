"use client";

import { Button } from "../common";
import { useState } from "react";
import useOnboarding from "@/hooks/useOnboarding";

export default function Congratulations() {
  const { submitForm, loading } = useOnboarding();
  const [submitting, setSubmitting] = useState(false);

  const handleFinish = async () => {
    try {
      setSubmitting(true);
      await submitForm(); 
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
      <Button
        onClick={handleFinish}
        disabled={submitting || loading}
        className="w-full">
        {submitting || loading ? "Saving..." : "Continue to Dashboard"}
      </Button>
    </div>
  );
}

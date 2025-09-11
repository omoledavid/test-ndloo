"use client";
import { OnboardingForm } from "@/components/onboarding";
import { useAuthStore } from "@/store/useAuthStore";
import Image from "next/image";

export default function OnboardingPage() {
  const { user } = useAuthStore();

  console.log("Onboarding this user", user);

  return (
    <div>
      <div
        className="bg-white size-full fixed inset-0 z-80 overflow-x-hidden overflow-y-auto pointer-events-none"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="vertically-centered-modal-label">
        <div className="flex lg:justify-center lg:items-center min-h-screen w-full">
          <div className="flex w-full max-w-4xl bg-white rounded-xl lg:shadow-lg overflow-hidden pointer-events-auto">
            {/* Left side image */}
            <div className="w-1/2 hidden lg:block">
              <Image
                src="/images/onboarding-image.png"
                alt="Onboarding Image"
                width={500}
                height={500}
                className="h-full w-full object-cover"
              />
            </div>
            {/* Right side empty white space */}
            <div className="lg:w-1/2 w-full bg-white">
              <OnboardingForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

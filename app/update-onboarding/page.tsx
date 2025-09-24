"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
// import { useUpdateProfile } from "@/hooks/useUpdateProfile";
import { useAuthStore } from "@/store/useAuthStore";
import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
interface ProfileData {
  general: {
    height: string;
    preferred_language: string;
    working_status: string;
    education?: string;
  };
  personality: {
    interests: string;
    love_language: string;
    social_life_style: string;
    communication_style?: string;
  };
  lifestyle: {
    smoking: string;
    drinking: string;
    religion: string;
    pets?: string;
  };
}

export default function UpdateOnboardingPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [profileData, setProfileData] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (user?.attribute?.profile_data) {
      setProfileData(user.attribute.profile_data as ProfileData);
    }
  }, [user]);

  const handleTagSelect = (
    section: keyof ProfileData,
    field: string,
    value: string
  ) => {
    setProfileData((prev) =>
      prev ? { ...prev, [section]: { ...prev[section], [field]: value } } : null
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    if (!profileData) return;

    try {
      const formData = new FormData();

      // ---- Top-level profile info (example, adjust if you collect them elsewhere) ----
      formData.append("firstname", user?.attribute?.firstname || "");
      formData.append("lastname", user?.attribute?.lastname || "");
      formData.append("dob", user?.attribute?.dob || "");
      formData.append("sex", user?.attribute?.sex || "");
      formData.append("intention", user?.attribute?.intention || "");

      // ---- Flatten profileData ----
      Object.entries(profileData).forEach(([section, fields]) => {
        Object.entries(fields).forEach(([key, value]) => {
          if (value) {
            // send as flat keys
            formData.append(key, String(value));
          }
        });
      });

      // Debug log
      for (const [key, val] of formData.entries()) {
        console.log(`${key}: ${val}`);
      }

      const response = await axios.post(
        "https://dev-api.ndloo.com/api/v1/user/profile",
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ Profile updated:", response.data);
      toast.success(response.data?.message || "Profile updated successfully!");

      // update global store
      useAuthStore.getState().updateUser(response.data.data.user);

      router.push("/dashboard");
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(
          error.response?.data?.message || "Failed to update profile"
        );
        console.error("❌ Axios error:", error.response?.data || error.message);
      } else {
        toast.error("Unexpected error");
        console.error("❌ Unknown error:", error);
      }
    } finally {
      setLoading(false);
    }
  };

  if (!profileData) return <div className="p-4">Loading profile...</div>;

  // ---- Tag Button ----
  const TagButton = ({
    label,
    isSelected,
    onClick,
    variant = "default",
  }: {
    label: string;
    isSelected: boolean;
    onClick: () => void;
    variant?: "default" | "red" | "blue";
  }) => {
    let base =
      "px-4 py-2 rounded-full text-sm font-medium transition-colors border ";

    if (variant === "red") {
      base += isSelected
        ? "bg-red-500 text-white border-red-500"
        : "bg-white text-gray-700 border-gray-200 hover:border-red-300";
    } else if (variant === "blue") {
      base += isSelected
        ? "bg-blue-500 text-white border-blue-500"
        : "bg-white text-gray-700 border-gray-200 hover:border-blue-300";
    } else {
      base += isSelected
        ? "bg-orange-100 text-orange-700 border-orange-300"
        : "bg-white text-gray-700 border-gray-200 hover:border-orange-300";
    }

    return (
      <button type="button" onClick={onClick} className={base}>
        {label}
      </button>
    );
  };

  // ---- Options ----
  const heightOptions = Array.from({ length: 81 }, (_, i) => `${140 + i} cm`);
  const languageOptions = [
    "English",
    "Spanish",
    "French",
    "German",
    "Chinese",
    "Japanese",
    "Other",
  ];
  const religionOptions = [
    "Christianity",
    "Islam",
    "Judaism",
    "Hinduism",
    "Buddhism",
    "Other",
    "None",
  ];
  const loveLanguageOptions = [
    "Gestures",
    "Gifts",
    "Compliments",
    "Time together",
  ];
  const smokingOptions = ["Never", "Socially", "Regularly"];
  const drinkingOptions = ["Never", "Socially", "Regularly"];
  const workOptions = ["Employed", "Unemployed", "Student", "Other"];
  const educationOptions = [
    "High School",
    "Associate Degree",
    "Bachelor's Degree",
    "Master's Degree",
    "Doctorate",
    "Other",
  ];
  //   const petOptions = ["Dog", "Cat", "Bird", "Fish", "Reptile", "None"];
  //   const personalityOptions = [
  //     "Big texter",
  //     "Phone caller",
  //     "Bad texter",
  //     "Bad caller",
  //   ];
  const socialOptions = [
    "Sociable",
    "Introvert",
    "Extrovert",
    "Stay at home",
    "Ambivert",
  ];

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-end p-4 border-b">
        <h2
          className="text-xl font-semibold cursor-pointer text-gray-900"
          onClick={() => router.push("/dashboard")}>
          Skip
        </h2>
        <button
          onClick={() => router.push("/dashboard")}
          className="p-2 mr-2 rounded-full">
          <ArrowRight size={24} className="text-black cursor-pointer" />
        </button>
      </div>

      <div className="p-4 space-y-6">
        {/* Religion */}
        <OptionGroup
          title="Religion"
          options={religionOptions}
          value={profileData?.lifestyle?.religion}
          onSelect={(val) => handleTagSelect("lifestyle", "religion", val)}
        />

        {/* Love Language */}
        <OptionGroup
          title="Love Language"
          options={loveLanguageOptions}
          value={profileData?.personality?.love_language}
          onSelect={(val) =>
            handleTagSelect("personality", "love_language", val)
          }
        />

        {/* Interests */}
        <OptionGroup
          title="Interests"
          options={["Money", "Sex", "Romance"]}
          value={profileData?.personality?.interests}
          onSelect={(val) => handleTagSelect("personality", "interests", val)}
        />

        {/* Smoking */}
        <OptionGroup
          title="Smoking"
          options={smokingOptions}
          value={profileData?.lifestyle?.smoking}
          onSelect={(val) => handleTagSelect("lifestyle", "smoking", val)}
        />

        {/* Drinking */}
        <OptionGroup
          title="Drinking"
          options={drinkingOptions}
          value={profileData?.lifestyle?.drinking}
          onSelect={(val) => handleTagSelect("lifestyle", "drinking", val)}
        />

        {/* Height */}
        <OptionGroup
          title="Height"
          options={heightOptions}
          value={profileData?.general?.height}
          onSelect={(val) => handleTagSelect("general", "height", val)}
        />

        {/* Preferred Language */}
        <OptionGroup
          title="Preferred Language"
          options={languageOptions}
          value={profileData?.general?.preferred_language}
          onSelect={(val) =>
            handleTagSelect("general", "preferred_language", val)
          }
        />

        {/* Work Status */}
        <OptionGroup
          title="Work Status"
          options={workOptions}
          value={profileData?.general?.working_status}
          onSelect={(val) => handleTagSelect("general", "working_status", val)}
        />

        {/* Education */}
        <OptionGroup
          title="Education"
          options={educationOptions}
          value={profileData?.general?.education || ""}
          onSelect={(val) => handleTagSelect("general", "education", val)}
        />

        {/* Pets */}
        {/* <OptionGroup
          title="Pets"
          options={petOptions}
          value={profileData.lifestyle.pets || ""}
          onSelect={(val) => handleTagSelect("lifestyle", "pets", val)}
        /> */}

        {/* Communication Style */}
        {/* <OptionGroup
          title="Communication Style"
          options={personalityOptions}
          value={profileData.personality.communication_style || ""}
          onSelect={(val) =>
            handleTagSelect("personality", "communication_style", val)
          }
        /> */}

        {/* Social Life Style */}
        <OptionGroup
          title="Social Life Style"
          options={socialOptions}
          value={profileData?.personality?.social_life_style || "" }
          onSelect={(val) =>
            handleTagSelect("personality", "social_life_style", val)
          }
        />

        {/* Continue */}
        <div className="pt-4">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full cursor-pointer bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-lg text-lg font-medium hover:from-red-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed">
            {loading ? "Updating..." : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );

  // ---- Reusable group ----
  function OptionGroup({
    title,
    options,
    value,
    onSelect,
  }: {
    title: string;
    options: string[];
    value: string;
    onSelect: (val: string) => void;
  }) {
    return (
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-3">{title}</h3>
        <div className="flex flex-wrap gap-2">
          {options.map((opt) => (
            <TagButton
              key={opt}
              label={opt}
              isSelected={value === opt}
              onClick={() => onSelect(opt)}
            />
          ))}
        </div>
      </div>
    );
  }
}

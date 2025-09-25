"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";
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

// ✅ Provide sensible defaults instead of null
const initialProfileData: ProfileData = {
  general: {
    height: "",
    preferred_language: "",
    working_status: "",
    education: "",
  },
  personality: {
    interests: "",
    love_language: "",
    social_life_style: "",
    communication_style: "",
  },
  lifestyle: {
    smoking: "",
    drinking: "",
    religion: "",
    pets: "",
  },
};

export default function UpdateOnboardingPage() {
  const router = useRouter();
  const { user, token } = useAuthStore();
  const [profileData, setProfileData] =
    useState<ProfileData>(initialProfileData);
  const [loading, setLoading] = useState(false);

  const handleTagSelect = (
    section: keyof ProfileData,
    field: string,
    value: string
  ) => {
    setProfileData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

const handleSubmit = async () => {
  setLoading(true);
  if (!profileData) return;

  try {
    const formData = new FormData();

    // ---- Top-level profile info (always required) ----
    // formData.append("firstname", user?.attribute?.firstname || "");
    // formData.append("lastname", user?.attribute?.lastname || "");
    // formData.append("dob", user?.attribute?.dob || "");
    // formData.append("sex", user?.attribute?.sex || "");
    // formData.append("intention", user?.attribute?.intention || "");

    // ---- Flatten profileData: send both flat + nested ----
    Object.entries(profileData).forEach(([section, fields]) => {
      Object.entries(fields).forEach(([key, value]) => {
        if (!value) return;

        // 1. flat key (top-level, e.g. "smoking", "education")
        formData.append(key, String(value));

        // 2. nested key (profile_data[section][key])
        formData.append(`profile_data[${section}][${key}]`, String(value));
      });
    });

    // Debug log
    console.group("🔍 Payload being sent:");
    for (const [key, val] of formData.entries()) {
      console.log(`${key}: ${val}`);
    }
    console.groupEnd();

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
      toast.error(error.response?.data?.message || "Failed to update profile");
      console.error("❌ Axios error:", error.response?.data || error.message);
    } else {
      toast.error("Unexpected error");
      console.error("❌ Unknown error:", error);
    }
  } finally {
    setLoading(false);
  }
};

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
  const heightOptions = [
    "4'11",
    "5'0",
    "5'1",
    "5'2",
    "5'3",
    "5'4",
    "5'5",
    "5'6",
    "5'7",
    "5'8",
    "5'9",
    "5'10",
    "5'11",
    "6'0",
    "6'1",
    "6'2",
    "6'3",
    "6'4",
    "6'5",
    "6'6",
  ];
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
          value={profileData.lifestyle.religion}
          onSelect={(val) => handleTagSelect("lifestyle", "religion", val)}
        />

        {/* Love Language */}
        <OptionGroup
          title="Love Language"
          options={loveLanguageOptions}
          value={profileData.personality.love_language}
          onSelect={(val) =>
            handleTagSelect("personality", "love_language", val)
          }
        />

        {/* Interests */}
        <OptionGroup
          title="Interests"
          options={["Money", "Sex", "Romance"]}
          value={profileData.personality.interests}
          onSelect={(val) => handleTagSelect("personality", "interests", val)}
        />

        {/* Smoking */}
        <OptionGroup
          title="Smoking"
          options={smokingOptions}
          value={profileData.lifestyle.smoking}
          onSelect={(val) => handleTagSelect("lifestyle", "smoking", val)}
        />

        {/* Drinking */}
        <OptionGroup
          title="Drinking"
          options={drinkingOptions}
          value={profileData.lifestyle.drinking}
          onSelect={(val) => handleTagSelect("lifestyle", "drinking", val)}
        />

        {/* Height */}
        <OptionGroup
          title="Height"
          options={heightOptions}
          value={profileData.general.height}
          onSelect={(val) => handleTagSelect("general", "height", val)}
        />

        {/* Preferred Language */}
        <OptionGroup
          title="Preferred Language"
          options={languageOptions}
          value={profileData.general.preferred_language}
          onSelect={(val) =>
            handleTagSelect("general", "preferred_language", val)
          }
        />

        {/* Work Status */}
        <OptionGroup
          title="Work Status"
          options={workOptions}
          value={profileData.general.working_status}
          onSelect={(val) => handleTagSelect("general", "working_status", val)}
        />

        {/* Education */}
        <OptionGroup
          title="Education"
          options={educationOptions}
          value={profileData.general.education || ""}
          onSelect={(val) => handleTagSelect("general", "education", val)}
        />

        {/* Social Life Style */}
        <OptionGroup
          title="Social Life Style"
          options={socialOptions}
          value={profileData.personality.social_life_style || ""}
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

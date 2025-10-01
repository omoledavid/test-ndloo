"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useUpdateProfile } from "@/hooks/useUpdateProfile";
import { useFetchProfile } from "@/hooks/useFetchProfile";

interface ProfileData {
  general: {
    height: string;
    preferred_language: string;
    working_status: string;
  };
  personality: {
    love_language: string;
    interest: string;
    zodiac_sign: string;
  };
  live_style: {
    smoking: string;
    drinking: string;
    religion: string;
    social_life_style: string;
  };
}

export default function UpdateProfilePage() {
  const router = useRouter();

  const defaultProfileData: ProfileData = {
    general: { height: "", preferred_language: "", working_status: "" },
    personality: { love_language: "", interest: "", zodiac_sign: "" },
    live_style: {
      smoking: "",
      drinking: "",
      religion: "",
      social_life_style: "",
    },
  };

  const [profileData, setProfileData] =
    useState<ProfileData>(defaultProfileData);

  const { updateProfile, loading: updating } = useUpdateProfile();
  const {
    data: fetchedData,
    loading: fetching,
    fetchProfile,
  } = useFetchProfile(true);

  // ✅ when fetchedData changes, prefill state
  useEffect(() => {
    if (fetchedData?.data?.user?.attribute?.profile_data) {
      setProfileData({
        ...defaultProfileData,
        ...fetchedData.data.user.attribute.profile_data,
      } as ProfileData);
    }
  }, [fetchedData]);

  const handleTagSelect = <Section extends keyof ProfileData>(
    section: Section,
    field: keyof ProfileData[Section],
    value: string
  ) => {
    setProfileData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleSubmit = async () => {
    console.log("Submitting profile data:", profileData);
    const res = await updateProfile(profileData);
    if (res) {
      // ✅ refresh latest profile from API after update
      await fetchProfile();
    }
  };

  if (fetching) {
    return <div className="p-4">Loading profile...</div>;
  }

  // ---- Tag Button ----
  const TagButton = ({
    label,
    isSelected,
    onClick,
  }: {
    label: string;
    isSelected: boolean;
    onClick: () => void;
  }) => (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors
        ${
          isSelected
            ? "bg-red-500 text-white border-red-500"
            : "bg-white text-gray-700 border-gray-200 hover:border-red-300"
        }
      `}>
      {label}
    </button>
  );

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
    "French",
    "Spanish",
    "German",
    "Chinese",
    "Japanese",
  ];
  const workingStatusOptions = [
    "Employed",
    "Unemployed",
    "Student",
    "Self-employed",
  ];
  const religionOptions = ["Christian", "Islam", "Judaism", "Other", "None"];
  const loveLanguageOptions = [
    "Quality time",
    "Words of affirmation",
    "Acts of service",
    "Physical touch",
    "Receiving gifts",
  ];
  const smokingOptions = ["No", "Occasionally", "Yes"];
  const drinkingOptions = ["No", "Occasionally", "Yes"];
  const interestOptions = ["Sports", "Music", "Movies", "Travel", "Reading"];
  const zodiacOptions = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces",
  ];
  const socialLifestyleOptions = [
    "Introvert",
    "Stay at home",
    "Extrovert",
    "Ambivert",
  ];

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center p-4 border-b cursor-pointer">
        <button
          onClick={() => router.push("/userProfile")}
          className="p-2 mr-2 rounded-full hover:bg-gray-100">
          <ArrowLeft size={24} className="text-black cursor-pointer" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">Update Profile</h2>
      </div>

      <div className="p-4 space-y-6">
        {/* General Section */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Height</h3>
          <div className="flex flex-wrap gap-2">
            {heightOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.general.height === option}
                onClick={() => handleTagSelect("general", "height", option)}
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">
            Preferred Language
          </h3>
          <div className="flex flex-wrap gap-2">
            {languageOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.general.preferred_language === option}
                onClick={() =>
                  handleTagSelect("general", "preferred_language", option)
                }
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">
            Working Status
          </h3>
          <div className="flex flex-wrap gap-2">
            {workingStatusOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.general.working_status === option}
                onClick={() =>
                  handleTagSelect("general", "working_status", option)
                }
              />
            ))}
          </div>
        </div>

        {/* Personality Section */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">
            Love Language
          </h3>
          <div className="flex flex-wrap gap-2">
            {loveLanguageOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.personality.love_language === option}
                onClick={() =>
                  handleTagSelect("personality", "love_language", option)
                }
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Interest</h3>
          <div className="flex flex-wrap gap-2">
            {interestOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.personality.interest === option}
                onClick={() =>
                  handleTagSelect("personality", "interest", option)
                }
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">
            Zodiac Sign
          </h3>
          <div className="flex flex-wrap gap-2">
            {zodiacOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.personality.zodiac_sign === option}
                onClick={() =>
                  handleTagSelect("personality", "zodiac_sign", option)
                }
              />
            ))}
          </div>
        </div>

        {/* Lifestyle Section */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Smoking</h3>
          <div className="flex flex-wrap gap-2">
            {smokingOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.live_style.smoking === option}
                onClick={() => handleTagSelect("live_style", "smoking", option)}
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Drinking</h3>
          <div className="flex flex-wrap gap-2">
            {drinkingOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.live_style.drinking === option}
                onClick={() =>
                  handleTagSelect("live_style", "drinking", option)
                }
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Religion</h3>
          <div className="flex flex-wrap gap-2">
            {religionOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.live_style.religion === option}
                onClick={() =>
                  handleTagSelect("live_style", "religion", option)
                }
              />
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">
            Social Lifestyle
          </h3>
          <div className="flex flex-wrap gap-2">
            {socialLifestyleOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.live_style.social_life_style === option}
                onClick={() =>
                  handleTagSelect("live_style", "social_life_style", option)
                }
              />
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            onClick={handleSubmit}
            disabled={updating}
            className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-lg text-lg font-medium hover:from-red-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            {updating ? "Updating..." : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}

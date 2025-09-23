"use client";
import React, { useState } from "react";
import { ArrowLeft } from "lucide-react";

interface ProfileData {
  general: {
    height: string;
    preferred_language: string;
    working_status: string;
  };
  personality: {
    interests: string;
    love_language: string;
    zodiac_sign: string;
  };
  lifestyle: {
    smoking: string;
    drinking: string;
    religion: string;
  };
}

interface User {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  profile_data: ProfileData;
}

interface Props {
  user: User;
  token: string;
  onBack: () => void;
}

const UpdateProfile: React.FC<Props> = ({ user, token, onBack }) => {
  const [profileData, setProfileData] = useState<ProfileData>({
    ...user?.profile_data,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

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
    setError(null);
    setSuccess(null);

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError("Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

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
    let baseClasses =
      "px-4 py-2 rounded-full text-sm font-medium transition-colors border ";

    if (variant === "red") {
      baseClasses += isSelected
        ? "bg-red-500 text-white border-red-500"
        : "bg-white text-gray-700 border-gray-200 hover:border-red-300";
    } else if (variant === "blue") {
      baseClasses += isSelected
        ? "bg-blue-500 text-white border-blue-500"
        : "bg-white text-gray-700 border-gray-200 hover:border-blue-300";
    } else {
      baseClasses += isSelected
        ? "bg-orange-100 text-orange-700 border-orange-300"
        : "bg-white text-gray-700 border-gray-200 hover:border-orange-300";
    }

    return (
      <button type="button" onClick={onClick} className={baseClasses}>
        {label}
      </button>
    );
  };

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
  const personalityOptions = [
    "Big texted",
    "Phone caller",
    "Bad texter",
    "Bad caller",
  ];
  const socialOptions = [
    "Sociatable",
    "Introvert",
    "Extrovert",
    "Stay at home",
  ];
  const additionalOptions = ["Ambitious"];

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center p-4 border-b">
        <button
          onClick={onBack}
          className="p-2 mr-2 rounded-full hover:bg-gray-100">
          <ArrowLeft size={24} className="text-gray-600" />
        </button>
        <h2 className="text-xl font-semibold text-gray-900">Update Profile</h2>
      </div>

      <div className="p-4 space-y-6">
        {/* Religion */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Religion</h3>
          <div className="flex flex-wrap gap-2">
            {religionOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.lifestyle.religion === option}
                onClick={() => handleTagSelect("lifestyle", "religion", option)}
              />
            ))}
          </div>
        </div>

        {/* Love Language */}
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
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

          {/* Money, Sex, Romance row */}
          <div className="flex gap-2 mb-4">
            <TagButton
              label="Money"
              isSelected={profileData.personality.interests === "Money"}
              onClick={() =>
                handleTagSelect("personality", "interests", "Money")
              }
              variant="red"
            />
            <TagButton
              label="Sex"
              isSelected={profileData.personality.interests === "Sex"}
              onClick={() => handleTagSelect("personality", "interests", "Sex")}
            />
            <TagButton
              label="Romance"
              isSelected={profileData.personality.interests === "Romance"}
              onClick={() =>
                handleTagSelect("personality", "interests", "Romance")
              }
            />
          </div>
        </div>

        {/* Smoking */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">Smoking</h3>
          <div className="flex flex-wrap gap-2">
            {smokingOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.lifestyle.smoking === option}
                onClick={() => handleTagSelect("lifestyle", "smoking", option)}
              />
            ))}
          </div>
        </div>

        {/* Communication Style */}
        <div>
          <div className="flex flex-wrap gap-2 mb-4">
            {personalityOptions.map((option) => (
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

        {/* Social Life Style */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-3">
            Social life style
          </h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {socialOptions.map((option) => (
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

          {/* Ambitious tag */}
          <div className="flex gap-2">
            {additionalOptions.map((option) => (
              <TagButton
                key={option}
                label={option}
                isSelected={profileData.general.height === option}
                onClick={() => handleTagSelect("general", "height", option)}
                variant="red"
              />
            ))}
          </div>
        </div>

        {/* Status Messages */}
        {error && (
          <div className="p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg">
            {error}
          </div>
        )}
        {success && (
          <div className="p-3 bg-green-100 border border-green-300 text-green-700 rounded-lg">
            {success}
          </div>
        )}

        {/* Continue Button */}
        <div className="pt-4">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-lg text-lg font-medium hover:from-red-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
            {loading ? "Updating..." : "Continue"}
          </button>


        </div>
      </div>
    </div>
  );
};

export default UpdateProfile;

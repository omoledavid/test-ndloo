"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

function SettingsPage() {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("English");
  const [pushEnabled, setPushEnabled] = useState<boolean>(false);

  const languages: string[] = ["Spanish", "English", "French", "Yoruba"];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setIsDropdownOpen(false);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-6 rounded-2xl shadow-sm space-y-8">
      {/* Enable push notification */}
      <div className="flex items-center justify-between">
        <span className="text-gray-900 text-sm font-medium">
          Enable push notifications
        </span>
        <button
          type="button"
          onClick={() => setPushEnabled(!pushEnabled)}
          className={`relative w-12 cursor-pointer h-6 flex items-center rounded-sm transition-colors duration-300 ${
            pushEnabled
              ? "bg-gradient-to-r from-[#FF6600] to-[#FF0000] "
              : "bg-gray-300"
          }`}>
          <span
            className={`w-5 h-5 bg-white rounded-sm shadow transform transition-transform duration-300 ${
              pushEnabled ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>

      {/* Change Language */}
      <div className="flex justify-between items-center">
        <span className="block text-gray-900 text-sm font-medium mb-2">
          Change Language
        </span>
        <div className="relative w-1/2 ">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full px-4 py-3 cursor-pointer text-left bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition">
            <div className="flex items-center justify-between">
              <span>{selectedLanguage}</span>
              <ChevronDown
                className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </div>
          </button>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden animate-fadeIn z-10">
              {languages.map((language) => (
                <button
                  key={language}
                  type="button"
                  onClick={() => handleLanguageSelect(language)}
                  className={`w-full cursor-pointer px-4 py-3 text-left text-sm flex justify-between items-center transition ${
                    language === selectedLanguage
                      ? "text-red-600 bg-red-50 font-medium"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}>
                  <span>{language}</span>
                  {language === selectedLanguage && (
                    <span className="w-3 h-3 bg-white border-3 border-red-700 rounded-full" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Delete account */}
      <div className="flex items-center justify-between">
        <span className="text-gray-900 text-sm font-medium">
          Delete account
        </span>
        <button
          type="button"
          className="font-medium cursor-pointer bg-gradient-to-r from-[#FF6600] to-[#FF0000] hover:bg-[#FF0000] active:bg-[#FF0000] text-white py-2 px-6 rounded-lg shadow-sm transition">
          Delete
        </button>
      </div>
    </div>
  );
}

export default SettingsPage;

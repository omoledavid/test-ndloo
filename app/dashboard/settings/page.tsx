"use client";
import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useAuthStore } from "@/store/useAuthStore";
import axios, { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

function SettingsPage() {
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("English");
  const [pushEnabled, setPushEnabled] = useState<boolean>(false);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const { user } = useAuthStore();

  console.log("user  ", user);

  const router = useRouter();
  const languages: string[] = ["Spanish", "English", "French", "Yoruba"];

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    setIsDropdownOpen(false);
  };

  const handleDeleteAccount = async () => {
    if (!token) {
      setError("You must be logged in to delete your account.");
      return;
    }
    if (!passwordInput) {
      setError("Password is required.");
      return;
    }

    console.log("user password", passwordInput);

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await axios.delete(
        "https://dev-api.ndloo.com/api/v1/user/account",
        {
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          data: {
            password: passwordInput,
            confirmation: "DELETE",
          },
        }
      );

      console.log("delete account response", res.data);
      toast.success("Account deleted successfully");

      setSuccess(true);
      setIsModalOpen(false);
      // logout();
      router.push("/login");
    } catch (err) {
      toast.error("Failed to delete account");
      const error = err as AxiosError<{ message?: string }>;
      setError(error.response?.data?.message || "Failed to delete account");
    } finally {
      setLoading(false);
    }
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
              ? "bg-gradient-to-r from-[#FF6600] to-[#FF0000]"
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
        <div className="relative w-1/2">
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
                    <span className="w-3 h-3 bg-white border-2 border-red-700 rounded-full" />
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
          onClick={() => setIsModalOpen(true)}
          className="font-medium cursor-pointer bg-gradient-to-r from-[#FF6600] to-[#FF0000] hover:opacity-90 text-white py-2 px-6 rounded-lg shadow-sm transition">
          Delete
        </button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Confirm Account Deletion
            </h2>
            <p className="text-sm text-gray-600">
              Please enter your password to confirm account deletion. This
              action cannot be undone.
            </p>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-3 py-2 border text-black border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF0000]"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-sm rounded-lg cursor-pointer bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white hover:opacity-90 disabled:opacity-50 transition">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={loading}
                className="px-4 py-2 cursor-pointer text-sm rounded-lg border text-[#FF0000] border-gray-300 hover:bg-gray-100 transition">
                {loading ? "Deleting..." : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success */}
      {/* {success && (
        <p className="text-sm text-green-600">
          Account deleted successfully. Redirecting...
        </p>
      )} */}
    </div>
  );
}

export default SettingsPage;

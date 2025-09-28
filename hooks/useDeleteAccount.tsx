"use client";

import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Cookies from "js-cookie";
import useOnboardingStore from "@/store/useOnboardingStore";

export function useDeleteAccount() {
  const [passwordInput, setPasswordInput] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();

  const handleDeleteAccount = async () => {
    if (!token) {
      setError("You must be logged in to delete your account.");
      return;
    }
    if (!passwordInput) {
      setError("Password is required.");
      return;
    }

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

      Cookies.remove("auth_token");
      Cookies.remove("onboarding_progress");
      console.log("delete account response", res.data);
      toast.success("Account deleted successfully");

      setSuccess(true);
      setIsModalOpen(false);
      useOnboardingStore.getState().clearStorage();
      logout();
      router.push("/login");
    } catch (err) {
      toast.error("Failed to delete account");
      const error = err as AxiosError<{ message?: string }>;
      setError(error.response?.data?.message || "Failed to delete account");
    } finally {
      setLoading(false);
    }
  };

  return {
    passwordInput,
    setPasswordInput,
    isModalOpen,
    setIsModalOpen,
    loading,
    error,
    success,
    handleDeleteAccount,
  };
}

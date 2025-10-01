"use client";
import { useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";

export function useAutoLogout() {
  const { token, tokenExpiry, logout } = useAuthStore();

  useEffect(() => {
    if (!token || !tokenExpiry) return;

    const expiry = new Date(tokenExpiry).getTime();
    const now = Date.now();

    if (now >= expiry) {
      logout();
      return;
    }

    // Set timeout to auto logout at expiry
    const timeout = setTimeout(() => {
      logout();
    }, expiry - now);

    return () => clearTimeout(timeout);
  }, [token, tokenExpiry, logout]);
}

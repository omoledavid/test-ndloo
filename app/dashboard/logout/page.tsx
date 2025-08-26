"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore"; // adjust path
function LogoutPage() {
  const router = useRouter();
  const { logout } = useAuthStore();

  useEffect(() => {
    logout(); // clear token/session
    router.push("/login");
  }, [logout, router]);

  return <p>Logging out...</p>;
}

export default LogoutPage;

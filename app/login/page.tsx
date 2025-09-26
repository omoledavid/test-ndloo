"use client";

import BackgroundImageGradient from "@/components/common/background";
import eye from "@/public/icons/eye-slash.svg";
import mail from "@/public/icons/sms-edit.svg";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuthStore } from "@/store/useAuthStore";
import NdlooLogo from "@/components/common/ndlooLogo";
import { motion } from "framer-motion";
import Link from "next/link";

function Login() {
  const router = useRouter();
  const { login, loading, error } = useAuthStore();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { progress, success } = await login(email, password);
      if (!success) return;

      if (progress !== undefined && progress < 50) {
        router.push("/dashboard/onboarding");
      } else if (progress !== undefined && progress > 50) {
        router.push("/dashboard/matches");
      } else {
        router.push("/dashboard");
      }
    } catch {
      // error handled by store
    }
  };

  return (
    <div className="h-screen w-full flex">
      {/* Left background */}
      <BackgroundImageGradient />

      {/* Right section */}
      <div className="w-full md:w-1/2 flex items-center justify-center bg-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md p-6">
          <NdlooLogo />

          {/* Title */}
          <h1 className="text-3xl text-[#000000] font-semibold text-center">
            Welcome Back
          </h1>
          <p className="text-[#6A6A6A] text-center mt-1">
            First step to begin your love story
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 pr-10 text-gray-700 border border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Image
                src={mail}
                alt="mail"
                className="absolute right-3 top-3 w-5 h-5 opacity-70"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 pr-10 text-gray-700 placeholder-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 transition">
                <Image src={eye} alt="toggle password" className="w-5 h-5" />
              </button>
            </div>

            {/* Error */}
            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-600 text-sm text-center">
                {error}
              </motion.p>
            )}

            {/* Forgot Password */}
            <div className="flex justify-end">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}>
                <Link
                  href="/forgot-password"
                  className="text-sm text-[#FF0000] hover:underline">
                  Forgot Password?
                </Link>
              </motion.div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full py-3 bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white font-medium rounded-md shadow-lg hover:opacity-95 transition">
              {loading ? "Logging in..." : "Login"}
            </motion.button>
          </form>

          {/* Signup Link */}
          <p className="text-center text-[#101010] mt-6">
            Don&apos;t have an account?{" "}
            <Link
              href="/createaccount"
              className="text-[#FF0000] font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default Login;

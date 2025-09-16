"use client";
import BackgroundImageGradient from "@/components/common/background";
import eye from "@/public/icons/eye-slash.svg";
import mail from "@/public/icons/sms-edit.svg";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useAuthStore } from "@/store/useAuthStore";
import NdlooLogo from "@/components/common/ndlooLogo";

function Login() {
  const router = useRouter();

  const { login, loading, error, token } = useAuthStore();

  console.log("token", token);

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const { progress, success } = await login(email, password);

      if (!success) return;

      if (progress !== undefined && progress < 100) {
        router.push("/dashboard/onboarding");
      } else if (progress !== undefined && progress >= 100) {
        router.push("/dashboard/matches");
      } else {
        router.push("/dashboard");
      }
    } catch {
      // error state already managed in Zustand
    }
  };

  return (
    <div className="h-screen w-full flex">
      {/* background with gradient + image */}
      <BackgroundImageGradient />

      {/* right side */}
      <div className=" w-full md:w-1/2 flex items-center justify-center bg-white">
        <div className="w-full max-w-md p-6">
          <NdlooLogo />
          {/* Title */}
          <h1 className="text-3xl text-[#000000] font-semibold text-center">
            Welcome Back
          </h1>
          <p className="text-[#6A6A6A] text-center mt-1">
            First step to begin your love story
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {/* Email */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 text-gray-700 border border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Image
                src={mail}
                alt="mail"
                className="absolute right-3 top-3 text-gray-400 w-5 h-5"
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
                className="w-full px-4 py-3 text-gray-700 placeholder-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute cursor-pointer right-3 top-3 text-gray-400">
                <Image src={eye} alt="eye" className="w-5 h-5" />
              </button>
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            {/* <a
              className="text-right text-[#FF0000] block hover:underline cursor-pointer"
              href="forgotpassword">
              Forgot Password
            </a> */}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-[#E7E7E7] font-medium rounded-md shadow hover:opacity-90 transition cursor-pointer">
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Signup Link */}
          <p className="text-center text-[#101010] mt-4">
            Don&apos;t have an account?{" "}
            <a
              href="/createaccount"
              className="text-[#FF0000] font-medium hover:underline">
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

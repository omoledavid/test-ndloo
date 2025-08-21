"use client";
import { useState } from "react";
import Image from "next/image";
import eye from "@/public/icons/eye-slash.svg";
import mail from "@/public/icons/sms-edit.svg";
import BackgroundImageGradient from "@/components/common/background";
function CreateAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  return (
    <div className="h-screen w-full flex">
      {/* background with gradient + image */}

      <BackgroundImageGradient />
      {/* right side */}
      <div className="min-h-screen w-full md:w-1/2 flex items-center justify-center bg-white">
        <div className="w-full max-w-md p-6">
          {/* Title */}
          <h1 className="text-3xl text-[#000000] font-semibold text-center">
            Create a Ndloo account
          </h1>
          <p className="text-[#6A6A6A] text-center mt-1">
            First step to begin your love story
          </p>

          {/* Form */}
          <form className="mt-8 space-y-4">
            {/* First Name */}
            <div className="relative">
              <input
                type="text"
                placeholder="First name"
                className="w-full px-4 py-3 border text-gray-700 border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* Last Name */}
            <div className="relative">
              <input
                type="text"
                placeholder="Last name"
                className="w-full px-4 py-3 border text-gray-700 border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 border text-gray-700 border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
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
                className="w-full px-4 py-3 text-gray-700 placeholder-gray-400 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute cursor-pointer right-3 top-3 text-gray-400">
                {showPassword ? (
                  <Image src={eye} alt="eye" className=" w-5 h-5" />
                ) : (
                  <Image src={eye} alt="eye" className=" w-5 h-5" />
                )}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                className="w-full px-4 py-3 border text-gray-700 border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3 cursor-pointer text-gray-400">
                {showConfirmPassword ? (
                  <Image src={eye} alt="eye" className=" w-5 h-5" />
                ) : (
                  <Image src={eye} alt="eye" className=" w-5 h-5" />
                )}
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-[#E7E7E7] font-medium rounded-md shadow hover:opacity-90 transition cursor-pointer ">
              Create an account
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-[#101010] mt-4">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#FF0000] font-medium hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;

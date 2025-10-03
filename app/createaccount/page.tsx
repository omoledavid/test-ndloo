"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import eye from "@/public/icons/eye-slash.svg";
import mail from "@/public/icons/sms-edit.svg";
import BackgroundImageGradient from "@/components/common/background";
import NdlooLogo from "@/components/common/ndlooLogo";

function CreateAccount() {
  const router = useRouter();
  const signup = useAuthStore((state) => state.signup);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);
  // const user = useAuthStore((state) => state.user);
  const [form, setForm] = useState({
    id:"",
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // update inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const success = await signup(form);
    if (success) {
      console.log("success", success);

      router.push("/verifyEmail");
    }
  };

  // Redirect after successful signup (no error + not loading)
  useEffect(() => {
    if (!loading && !error) {
      // router.push("/verifyEmail");
    }
  }, [loading, error, router]);

  return (
    <div className="h-screen w-full flex">
      <BackgroundImageGradient />

      <div className=" w-full md:w-1/2 flex items-center overflow-y-hidden justify-center bg-white">
        <div className="w-full max-w-md p-6">
          <NdlooLogo />
          <h1 className="text-3xl text-[#000000] font-semibold text-center">
            Create a Ndloo account
          </h1>
          <p className="text-[#6A6A6A] text-center mt-1">
            First step to begin your love story
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-3">
            <input
              type="text"
              name="firstname"
              placeholder="First name"
              value={form.firstname}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border text-gray-700 border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
            />

            <input
              type="text"
              name="lastname"
              placeholder="Last name"
              value={form.lastname}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border text-gray-700 border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
            />

            <div className="relative">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border text-gray-700 border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600"
              />
              <Image
                src={mail}
                alt="mail"
                className="absolute right-3 top-3 text-gray-400 w-5 h-5"
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={handleChange}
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

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="password_confirmation"
                placeholder="Confirm password"
                value={form.password_confirmation}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border text-gray-700 border-gray-300 placeholder-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-3 cursor-pointer text-gray-400">
                <Image src={eye} alt="eye" className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <p className="text-red-600 text-sm text-center">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-[#E7E7E7] font-medium rounded-md shadow hover:opacity-90 transition cursor-pointer disabled:opacity-70">
              {loading ? "Creating account..." : "Create an account"}
            </button>
          </form>

          <p className="text-center text-[#101010] mt-4 mb-12">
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

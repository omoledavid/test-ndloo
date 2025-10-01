"use client";
import BackgroundImageGradient from "@/components/common/background";
import { useState, useRef, useEffect } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import axios from "axios";
import { useRouter } from "next/navigation";
import NdlooLogo from "@/components/common/ndlooLogo";
function VerifyEmail() {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [timer, setTimer] = useState(60);
  const [resendLoading, setResendLoading] = useState(false);
  const router = useRouter();
  const { verifyEmail, loading, error } = useAuthStore();
  const user = useAuthStore((state) => state.user);
  //  const token = useAuthStore((state) => state.token);
  // if (user) {
  //   console.log("user", user);
  // }
  // console.log("token", token);

  // countdown for resend
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (value: string, index: number) => {
    if (/^[0-9]$/.test(value) || value === "") {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value !== "" && index < 3) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = async () => {
    if (
      !user?.email ||
      !user?.firstname ||
      !user?.lastname ||
      !user?.password
    ) {
      alert("User information missing. Please sign up again.");
      return;
    }

    try {
      setResendLoading(true);
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/email/resend`,
        {
          email: user.email,
          firstname: user.firstname,
          lastname: user.lastname,
          password: user.password,
          password_confirmation: user.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setOtp(["", "", "", ""]);
      setTimer(60);
      alert("Verification code resent successfully!");
    } catch (err) {
      console.error("Failed to resend OTP:", err);
      alert("Failed to resend code. Please try again.");
    } finally {
      setResendLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const joinedCode = otp.join(""); // combine all digits
    if (joinedCode.length < 4) {
      alert("Please enter the full code");
      return;
    }

    if (!user) {
      // alert("User data missing. Please sign up again.");
      return;
    }

    console.log("user", user);

    const success = await verifyEmail(
      joinedCode,
      user.password,
      user.password_confirmation
    );
    if (success) {
      router.push("/dashboard/onboarding");
    }
  };

  return (
    <div className="h-screen w-full flex">
      {/* background with gradient + image */}
      <BackgroundImageGradient />

      {/* right side */}
      <div className="min-h-screen w-full md:w-1/2 flex items-center justify-center bg-white">
        <div className="w-full max-w-md p-6">
          <NdlooLogo/>
          {/* Title */}
          <h1 className="text-3xl text-[#000000] font-semibold text-center">
            Verify Your Email
          </h1>
          <p className="text-[#6A6A6A] text-center mt-1">
            First step to begin your love story
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {/* OTP inputs */}
            <div className="flex justify-center gap-3 mt-8">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className="w-12 h-12 border-2 border-gray-300 text-gray-700 rounded-md text-center text-xl font-semibold focus:border-[#FF0000] focus:outline-none"
                />
              ))}
            </div>

            {/* Show error from store */}
            {error && (
              <p className="text-red-600 text-sm text-center mt-2">{error}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-center text-[#E7E7E7] font-medium rounded-md shadow hover:opacity-90 transition cursor-pointer">
              {loading ? "Verifying..." : "Verify Email"}
            </button>

            {/* Resend Code */}
            <button
              type="button"
              onClick={handleResend}
              disabled={timer > 0 || resendLoading}
              className="w-full py-3 border border-gray-300 text-gray-700 font-medium rounded-md shadow hover:bg-gray-50 transition cursor-pointer mt-3">
              {timer > 0 ? (
                <span>
                  Resend code <span className="text-[#FF0000]">({timer}s)</span>
                </span>
              ) : resendLoading ? (
                "Resending..."
              ) : (
                "Resend Code"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmail;

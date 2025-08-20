"use client";
import BackgroundImageGradient from "@/components/common/background";
import { useState, useRef, useEffect } from "react";

function VerifyEmail() {
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [timer, setTimer] = useState(60);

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

//   const handleResend = () => {
//     if (timer === 0) {
//       setOtp(["", "", "", ""]);
//       setTimer(60);
//     }
//   };

  return (
    <div className="h-screen w-full flex">
      {/* background with gradient + image */}

      <BackgroundImageGradient />
      {/* right side */}
      <div className="min-h-screen w-full md:w-1/2 flex items-center justify-center bg-white">
        <div className="w-full max-w-md p-6">
          {/* Title */}
          <h1 className="text-3xl text-[#000000] font-semibold text-center">
            Verify Your Email
          </h1>
          <p className="text-[#6A6A6A] text-center mt-1">
            First step to begin your love story
          </p>

          {/* Form */}
          <form className="mt-8 space-y-4">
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

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-center text-[#E7E7E7] font-medium rounded-md shadow hover:opacity-90 transition cursor-pointer ">
              {timer > 0 ? (
                <span>
                  Resend code <span className="text-[#FF0000]">({timer}s)</span>
                </span>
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

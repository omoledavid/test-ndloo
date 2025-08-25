import BackgroundImageGradient from "@/components/common/background";
import Image from "next/image";
import mail from "@/public/icons/sms-edit.svg";
import NdlooLogo from "@/components/common/ndlooLogo";
function ForgotPassword() {
  return (
    <div className="h-screen w-full flex">
      {/* background with gradient + image */}

      <BackgroundImageGradient />
      {/* right side */}
      <div className="min-h-screen w-full md:w-1/2 flex items-center justify-center bg-white">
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
          <form className="mt-8 space-y-4">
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

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-[#E7E7E7] font-medium rounded-md shadow hover:opacity-90 transition cursor-pointer ">
              Request OTP
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;

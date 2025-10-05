"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/useAuthStore";
import eye from "@/public/icons/eye-slash.svg";
import mail from "@/public/icons/sms-edit.svg";
import BackgroundImageGradient from "@/components/common/background";
import NdlooLogo from "@/components/common/ndlooLogo";

// Password strength checker
const getPasswordStrength = (password: string) => {
  if (!password) return { strength: 0, label: "", color: "" };

  let strength = 0;
  if (password.length >= 8) strength++;
  if (password.length >= 12) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;

  if (strength <= 2) return { strength, label: "Weak", color: "bg-red-500" };
  if (strength <= 3) return { strength, label: "Fair", color: "bg-yellow-500" };
  if (strength <= 4) return { strength, label: "Good", color: "bg-blue-500" };
  return { strength, label: "Strong", color: "bg-green-500" };
};

function CreateAccount() {
  const router = useRouter();
  const signup = useAuthStore((state) => state.signup);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);

  const [form, setForm] = useState({
    id: "",
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [passwordFocused, setPasswordFocused] = useState(false);

  // Validation states
  const [validationErrors, setValidationErrors] = useState<
    Record<string, string>
  >({});

  const passwordStrength = getPasswordStrength(form.password);
  const passwordsMatch = form.password === form.password_confirmation;

  // Real-time validation
  useEffect(() => {
    const errors: Record<string, string> = {};

    if (touched.firstname && form.firstname.length < 2) {
      errors.firstname = "First name must be at least 2 characters";
    }

    if (touched.lastname && form.lastname.length < 2) {
      errors.lastname = "Last name must be at least 2 characters";
    }

    if (
      touched.email &&
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      errors.email = "Please enter a valid email address";
    }

    if (touched.password && form.password.length < 8) {
      errors.password = "Password must be at least 8 characters";
    }

    if (
      touched.password_confirmation &&
      form.password_confirmation &&
      !passwordsMatch
    ) {
      errors.password_confirmation = "Passwords do not match";
    }

    setValidationErrors(errors);
  }, [form, touched, passwordsMatch]);

  // Update inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
  };

  // Handle form submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      firstname: true,
      lastname: true,
      email: true,
      password: true,
      password_confirmation: true,
    });

    // Check for validation errors
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!passwordsMatch) {
      return;
    }

    const success = await signup(form);
    if (success) {
      router.push("/verifyEmail");
    }
  };

  const isFormValid =
    form.firstname.length >= 2 &&
    form.lastname.length >= 2 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) &&
    form.password.length >= 8 &&
    passwordsMatch;

  return (
    <div className="min-h-screen w-full flex">
      <BackgroundImageGradient />

      <div className="w-full md:w-1/2 flex items-center justify-center bg-white overflow-y-auto">
        <div className="w-full max-w-md px-6 py-8 md:py-12">
          <NdlooLogo />

          <div className="text-center mb-8">
            <h1 className="text-2xl md:text-3xl text-[#000000] font-semibold">
              Create a Ndloo account
            </h1>
            <p className="text-[#6A6A6A] text-sm md:text-base mt-2">
              First step to begin your love story
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* First Name */}
            <div>
              <input
                type="text"
                name="firstname"
                placeholder="First name"
                value={form.firstname}
                onChange={handleChange}
                onBlur={() => handleBlur("firstname")}
                required
                className={`w-full px-4 py-3 border text-gray-700 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  validationErrors.firstname && touched.firstname
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-red-600"
                }`}
              />
              {validationErrors.firstname && touched.firstname && (
                <p className="text-red-500 text-xs mt-1 ml-1">
                  {validationErrors.firstname}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <input
                type="text"
                name="lastname"
                placeholder="Last name"
                value={form.lastname}
                onChange={handleChange}
                onBlur={() => handleBlur("lastname")}
                required
                className={`w-full px-4 py-3 border text-gray-700 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 transition-all ${
                  validationErrors.lastname && touched.lastname
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:ring-red-600"
                }`}
              />
              {validationErrors.lastname && touched.lastname && (
                <p className="text-red-500 text-xs mt-1 ml-1">
                  {validationErrors.lastname}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur("email")}
                  required
                  className={`w-full px-4 py-3 pr-12 border text-gray-700 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 transition-all ${
                    validationErrors.email && touched.email
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-red-600"
                  }`}
                />
                <Image
                  src={mail}
                  alt="mail"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5"
                />
              </div>
              {validationErrors.email && touched.email && (
                <p className="text-red-500 text-xs mt-1 ml-1">
                  {validationErrors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Password"
                  value={form.password}
                  onChange={handleChange}
                  onBlur={() => handleBlur("password")}
                  onFocus={() => setPasswordFocused(true)}
                  required
                  className={`w-full px-4 py-3 pr-12 text-gray-700 placeholder-gray-400 border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                    validationErrors.password && touched.password
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:ring-red-600"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}>
                  <Image
                    src={eye}
                    alt="toggle password visibility"
                    className="w-5 h-5"
                  />
                </button>
              </div>

              {/* Password Strength Indicator */}
              {(passwordFocused || form.password) && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full transition-all ${
                          level <= passwordStrength.strength
                            ? passwordStrength.color
                            : "bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  {passwordStrength.label && (
                    <p
                      className={`text-xs ml-1 ${
                        passwordStrength.strength <= 2
                          ? "text-red-500"
                          : passwordStrength.strength <= 3
                          ? "text-yellow-600"
                          : passwordStrength.strength <= 4
                          ? "text-blue-600"
                          : "text-green-600"
                      }`}>
                      Password strength: {passwordStrength.label}
                    </p>
                  )}
                </div>
              )}

              {validationErrors.password && touched.password && (
                <p className="text-red-500 text-xs mt-1 ml-1">
                  {validationErrors.password}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="password_confirmation"
                  placeholder="Confirm password"
                  value={form.password_confirmation}
                  onChange={handleChange}
                  onBlur={() => handleBlur("password_confirmation")}
                  required
                  className={`w-full px-4 py-3 pr-12 border text-gray-700 placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 transition-all ${
                    validationErrors.password_confirmation &&
                    touched.password_confirmation
                      ? "border-red-500 focus:ring-red-500"
                      : passwordsMatch && form.password_confirmation
                      ? "border-green-500 focus:ring-green-500"
                      : "border-gray-300 focus:ring-red-600"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }>
                  <Image
                    src={eye}
                    alt="toggle password visibility"
                    className="w-5 h-5"
                  />
                </button>
              </div>

              {touched.password_confirmation && form.password_confirmation && (
                <div className="mt-1 ml-1">
                  {passwordsMatch ? (
                    <p className="text-green-600 text-xs">✓ Passwords match</p>
                  ) : (
                    <p className="text-red-500 text-xs">
                      {validationErrors.password_confirmation}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Global Error */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm text-center">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || !isFormValid}
              className="w-full py-3 bg-gradient-to-r cursor-pointer from-[#FF6600] to-[#FF0000] text-white font-medium rounded-lg shadow-lg hover:shadow-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none mt-6">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Creating account...
                </span>
              ) : (
                "Create an account"
              )}
            </button>
          </form>

          <p className="text-center text-[#101010] text-sm mt-6">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-[#FF0000] font-medium hover:underline transition-colors">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CreateAccount;

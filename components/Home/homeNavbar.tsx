"use client";
import Image from "next/image";
import ndlooLogo from "@/public/images/brand/ndloo.png";
import ndlooRed from "@/public/images/brand/red-logo.png";
// import globe from "@/public/icons/globe-red.png";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuthStore } from "@/store/useAuthStore";

function HomeNavbar() {
  const [isScroll, setIsScroll] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const token = useAuthStore((state) => state.token);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScroll(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Detect PWA install availability
  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  // Trigger install
  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const promptEvent = deferredPrompt as any;
    promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;

    if (outcome === "accepted") {
      console.log("User accepted PWA installation");
    } else {
      console.log("User dismissed PWA installation");
    }

    setDeferredPrompt(null);
    setIsInstallable(false);
  };

  return (
    <nav
      className={`py-4 px-8 z-10 w-full flex fixed items-center justify-between transition-all duration-300 ${
        isScroll ? "bg-white shadow-md" : "bg-transparent"
      }`}>
      {/* Logo */}
      {isScroll ? (
        <Image
          src={ndlooRed}
          alt="Logo"
          width={100}
          priority
          className="inline-block h-auto transition-all duration-300"
        />
      ) : (
        <Image
          src={ndlooLogo}
          alt="Logo"
          width={100}
          priority
          className="inline-block h-auto transition-all duration-300"
        />
      )}

      {/* Right section */}
      <div className="flex gap-2 items-center justify-center">
        {/* <Image
          src={globe}
          alt="Globe"
          width={30}
          height={30}
          className="inline-block sm:block cursor-pointer transition-all duration-300"
          onClick={() => console.log("Globe Clicked")}
        /> */}

        {/* ✅ PWA Install button */}
        {isInstallable && (
          <button
            onClick={handleInstallClick}
            className={`rounded-md px-4 py-2 cursor-pointer transition duration-300 shadow-md ${
              isScroll
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
            }`}>
            Install App
          </button>
        )}

        {/* Sign Up */}
        {!token && (
          <Link href="/createaccount" className="no-underline">
            <button
              onClick={() => console.log("Sign Up Clicked")}
              className={`rounded-md px-4 py-2 cursor-pointer hover:bg-red-100 transition duration-300 shadow-md ${
                isScroll
                  ? "bg-white text-red-900"
                  : "bg-white/10 text-white backdrop-blur-sm hover:bg-white/20"
              }`}>
              Sign Up
            </button>
          </Link>
        )}

        {/* Login / Dashboard */}
        <Link href={token ? "/dashboard" : "/login"} className="no-underline">
          <button
            onClick={() => console.log("Login/Dashboard Clicked")}
            className={`rounded-md px-4 py-2 cursor-pointer transition duration-300 shadow-md ${
              isScroll
                ? "bg-transparent text-red-900 border border-red-200 hover:bg-red-100"
                : "bg-transparent text-white border border-white/30 hover:bg-white/10"
            }`}>
            {token ? "Dashboard" : "Login"}
          </button>
        </Link>
      </div>
    </nav>
  );
}

export default HomeNavbar;

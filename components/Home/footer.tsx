"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import ndlooLogo from "@/public/images/brand/ndloo.png";
import Link from "next/link";

function Footer() {
  const appStoreLogo =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 24 24'%3E%3Cpath d='M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z'/%3E%3C/svg%3E";

  const googlePlayLogo =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 24 24'%3E%3Cpath d='M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z'/%3E%3C/svg%3E";

  const socialIcons = {
    facebook:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 24 24'%3E%3Cpath d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'/%3E%3C/svg%3E",
    twitter:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 24 24'%3E%3Cpath d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'/%3E%3C/svg%3E",
    instagram:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 24 24'%3E%3Cpath d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'/%3E%3C/svg%3E",
    youtube:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='white' viewBox='0 0 24 24'%3E%3Cpath d='M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'/%3E%3C/svg%3E",
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const linkHoverVariants = {
    hover: {
      x: 5,
      transition: { duration: 0.2 },
    },
  };

  const socialHoverVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: { duration: 0.2 },
    },
  };

  const buttonHoverVariants = {
    hover: {
      scale: 1.05,
      y: -2,
      transition: { duration: 0.2 },
    },
    tap: {
      scale: 0.95,
      transition: { duration: 0.1 },
    },
  };

  return (
    <motion.footer
      className="bg-red-900 text-white"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}>
      {/* Download App Section */}
      <motion.div
        className="max-w-7xl mx-auto px-4 py-12"
        variants={itemVariants}>
        <div className="bg-red-700/30 backdrop-blur-sm border border-red-500/20 rounded-2xl p-8 mb-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <motion.h2
                className="text-3xl md:text-4xl font-bold mb-4"
                variants={itemVariants}>
                Download The App Now!
              </motion.h2>
              <motion.p
                className="text-red-100 text-lg max-w-md"
                variants={itemVariants}>
                Get the best experience with our mobile app. Available on all
                platforms.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              variants={itemVariants}>
              <motion.button
                className="bg-black hover:bg-gray-900 cursor-pointer rounded-xl px-6 py-3 flex items-center gap-3 transition-colors duration-300 group"
                variants={buttonHoverVariants}
                whileHover="hover"
                whileTap="tap">
                <Image
                  src={appStoreLogo}
                  alt="Apple logo"
                  width={24}
                  height={24}
                  className="group-hover:scale-110 transition-transform duration-200"
                />
                <div className="text-left">
                  <div className="text-xs text-gray-300">Download on</div>
                  <div className="text-lg font-semibold">App Store</div>
                </div>
              </motion.button>

              <motion.button
                className="bg-black hover:bg-gray-900 cursor-pointer rounded-xl px-6 py-3 flex items-center gap-3 transition-colors duration-300 group"
                variants={buttonHoverVariants}
                whileHover="hover"
                whileTap="tap">
                <Image
                  src={googlePlayLogo}
                  alt="Google Play logo"
                  width={24}
                  height={24}
                  className="group-hover:scale-110 transition-transform duration-200"
                />
                <div className="text-left">
                  <div className="text-xs text-gray-300">Get it on</div>
                  <div className="text-lg font-semibold">Google Play</div>
                </div>
              </motion.button>
            </motion.div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <motion.div
              className="mb-6"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}>
              <Image
                src={ndlooLogo}
                alt="Ndloo"
                // width={120}
                height={48}
                className="h-12 w-auto"
              />
            </motion.div>

            <motion.p
              className="text-red-100 text-lg mb-8 max-w-md leading-relaxed"
              variants={itemVariants}>
              Connecting people through innovative technology solutions.
            </motion.p>

            {/* Social Icons */}
            <motion.div className="flex gap-4" variants={itemVariants}>
              {Object.entries(socialIcons).map(([platform, icon]) => (
                <motion.a
                  key={platform}
                  href={`#${platform}`}
                  className="w-12 h-12 bg-red-700/50 hover:bg-red-700 rounded-full flex items-center justify-center backdrop-blur-sm border border-red-500/20 transition-colors duration-300"
                  variants={socialHoverVariants}
                  whileHover="hover"
                  aria-label={`Follow us on ${platform}`}>
                  <Image src={icon} alt={platform} width={20} height={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Company Section */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-6 text-white">Company</h3>
            <ul className="space-y-4">
              {[
                { label: "About", href: "/about" },
                { label: "Contact us", href: "/contact" },
                { label: "Blog", href: "/blog" },
              ].map(({ label, href }) => (
                <motion.li
                  key={label}
                  variants={linkHoverVariants}
                  whileHover="hover">
                  <Link
                    href={href}
                    className="text-red-100 hover:text-white transition-colors duration-300 flex items-center group">
                    <span className="group-hover:border-b group-hover:border-white transition-all duration-200">
                      {label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Section */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold mb-6 text-white">Contact us</h3>
            <ul className="space-y-4">
              <motion.li
                className="flex items-center gap-3 text-red-100 group cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}>
                <motion.svg
                  className="w-5 h-5 text-red-300 group-hover:text-white transition-colors duration-200"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  whileHover={{ scale: 1.1 }}>
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </motion.svg>
                <span className="group-hover:text-white transition-colors duration-200">
                  support@ndloo.com
                </span>
              </motion.li>

              {/* <motion.li
                className="flex items-center gap-3 text-red-100 group cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}
              >
                <motion.svg
                  className="w-5 h-5 text-red-300 group-hover:text-white transition-colors duration-200"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  whileHover={{ scale: 1.1 }}
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                </motion.svg>
                <span className="group-hover:text-white transition-colors duration-200">
                  (414) 687 - 5892
                </span>
              </motion.li> */}

              <motion.li
                className="flex items-center gap-3 text-red-100 group cursor-pointer"
                whileHover={{ x: 5 }}
                transition={{ duration: 0.2 }}>
                <motion.svg
                  className="w-5 h-5 text-red-300 group-hover:text-white transition-colors duration-200"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  whileHover={{ scale: 1.1 }}>
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </motion.svg>
                <span className="group-hover:text-white transition-colors duration-200">
                  United States of America
                </span>
              </motion.li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="border-t border-red-300/50 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
          variants={itemVariants}>
          <motion.p className="text-red-200 text-sm" variants={itemVariants}>
            Copyright © Ndloo 2025
          </motion.p>

          <motion.div className="flex gap-6 text-sm" variants={itemVariants}>
            {[
              { label: "Terms and Conditions", href: "/terms" },
              { label: "Privacy Policy", href: "/privacy" },
            ].map(({ label, href }) => (
              <motion.div
                key={label}
                whileHover={{ y: -1 }}
                transition={{ duration: 0.2 }}>
                <Link
                  href={href}
                  className="text-red-200 hover:text-white transition-colors duration-300 relative group">
                  <span className="group-hover:border-b group-hover:border-white transition-all duration-200">
                    {label}
                  </span>
                </Link>
              </motion.div>
            ))}

            <span className="text-red-300">All rights reserved</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.footer>
  );
}

export default Footer;

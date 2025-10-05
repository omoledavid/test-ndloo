"use client";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";
import hero1 from "@/public/images/hero1.webp";
import hero2 from "@/public/images/hero2.webp";
import hero3 from "@/public/images/hero3.webp";

const mockSlides = [
  {
    id: 1,
    title: "Find Your Match. Ignite your Journey",
    subtitle: "Connect with people and make memories",
    cta: "Join Now",
    src: hero1,
  },
  {
    id: 2,
    title: "Find Your spark. Let love Ignite",
    subtitle: "explore profiles and find your love story",
    cta: "Get Started",
    src: hero2,
  },
  {
    id: 3,
    title: "Discover Love, Embrace the future",
    subtitle: "Your love story begins here.",
    cta: "Explore",
    src: hero3,
  },
];

export default function CarouselHeader() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, -100]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % mockSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const slideVariants = {
    enter: () => ({
      opacity: 0,
      scale: 1.1,
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      scale: 1,
    },
    exit: () => ({
      zIndex: 0,
      opacity: 0,
      scale: 0.9,
    }),
  } as const;

  const buttonVariants = {
    rest: {
      scale: 1,
      backgroundColor: "#991b1b",
      boxShadow: "0 8px 25px rgba(153, 27, 27, 0.25)",
    },
    hover: {
      scale: 1.02,
      backgroundColor: "#7f1d1d",
      boxShadow: "0 12px 35px rgba(153, 27, 27, 0.4)",
      y: -2,
    },
    tap: {
      scale: 0.98,
      y: 0,
    },
  };

  return (
    <div className="w-full h-screen flex justify-start items-center px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={mockSlides[currentIndex].id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            opacity: { duration: 0.8, ease: "easeInOut" },
            scale: { duration: 0.8, ease: "easeInOut" },
          }}
          className="absolute inset-0 w-full h-full">
          <div className="relative w-full h-full">
            <Image
              src={mockSlides[currentIndex].src.src}
              alt={mockSlides[currentIndex].title}
              fill
              className="object-cover"
              priority
              quality={90}
            />
            {/* Dynamic Gradient Overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            />
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <motion.div style={{ y }} className="relative z-6 w-full max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={mockSlides[currentIndex].id}
            // variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col items-start text-left">
            {/* Title */}
            <motion.h1
              // variants={itemVariants}
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 leading-tight max-w-3xl">
              <motion.span
                initial={{ display: "inline-block" }}
                animate={{
                  textShadow: [
                    "0 0 0px rgba(255,255,255,0)",
                    "0 0 8px rgba(255,255,255,0.3)",
                    "0 0 0px rgba(255,255,255,0)",
                  ],
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 4,
                }}>
                {mockSlides[currentIndex].title}
              </motion.span>
            </motion.h1>
            {/* Subtitle */}
            <motion.p
              // variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-gray-100 mb-6 sm:mb-8 leading-relaxed max-w-2xl opacity-90">
              {mockSlides[currentIndex].subtitle}
            </motion.p>
            {/* CTA Button */}
            <motion.button
              variants={buttonVariants}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="group px-6 sm:px-8 py-3 sm:py-4 text-white rounded-xl cursor-pointer font-semibold text-sm sm:text-base relative overflow-hidden border border-red-700/30 transition-all duration-300">
              <motion.span className="relative flex items-center gap-2">
                {mockSlides[currentIndex].cta}
              </motion.span>
              {/* Button shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -skew-x-12"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8 }}
              />
            </motion.button>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-6">
        <div className="flex items-center gap-2 sm:gap-3">
          {mockSlides.map((_, index) => (
            <motion.div
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full cursor-pointer transition-all duration-300 ${
                index === currentIndex
                  ? "bg-white scale-125 shadow-lg"
                  : "bg-white/40 hover:bg-white/60"
              }`}
              whileHover={{ scale: 1.1 }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: index === currentIndex ? 1.25 : 1,
                backgroundColor:
                  index === currentIndex ? "#ffffff" : "rgba(255,255,255,0.4)",
              }}
              transition={{ delay: 0.05 * index, duration: 0.3 }}
            />
          ))}
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-60">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 sm:w-2 sm:h-2 bg-white/20 rounded-full"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`,
            }}
            animate={{
              y: [0, -15, 0],
              opacity: [0.1, 0.4, 0.1],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}

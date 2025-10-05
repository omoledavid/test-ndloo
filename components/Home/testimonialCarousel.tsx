"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import qouteTop from "@/public/icons/quote-top.png";
import qouteBottom from "@/public/icons/quote-bottom.png";
import backgroundimage from "@/public/images/hero2.webp";

const testimonials = [
  {
    name: "V. Peter",
    testimonial:
      "Other dating apps were like shooting fish in a barrel. But my girlfriend and I clicked right away on Ndloo, and the conversation was effortless. We've been together for over a year.",
  },
  {
    name: "Daniel B.",
    testimonial:
      "Ndloo's unique features, like virtual dates and detailed profiles, made my online dating experience much more enjoyable.",
  },
  {
    name: "Tony S.",
    testimonial:
      "Finding a match on Ndloo was easy and fun. I appreciate the effort they put into creating a positive dating environment.",
  },
];

export default function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [particles, setParticles] = useState<
    { left: string; top: string; delay: number; duration: number }[]
  >([]);

  useEffect(() => {
    if (isHovered) return;
    const generated = Array.from({ length: 6 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 2,
      duration: 4 + Math.random() * 2,
    }));
    setParticles(generated);

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const goToSlide = (index: number): void => {
    setCurrentIndex(index);
  };

  return (
    <section
      className="relative py-20 px-4 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(225, 0, 0, 0.4), rgba(200, 0, 0, 0.4)), url(${backgroundimage.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        minHeight: "60vh",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}>
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-transparent pointer-events-none" />

      <div className="relative z-6 max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            What Our Users Say
          </h2>
          <div className="w-24 h-1 bg-white/80 mx-auto rounded-full" />
        </motion.div>

        {/* Main testimonial area */}
        <div className="relative">
          {/* Testimonial content */}
          <div className="mx-16 text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonials[currentIndex].name}
                initial={{ opacity: 0, y: 50, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.95 }}
                transition={{
                  duration: 0.7,
                  ease: [0.4, 0, 0.2, 1],
                  type: "spring",
                  stiffness: 100,
                }}
                className="relative">
                {/* Quote card */}
                <div className=" rounded-2xl p-8 md:p-12 shadow-2xl">
                  {/* Top quote */}
                  <div className="flex justify-start mb-6">
                    <div className="w-12 h-12 opacity-60">
                      <Image
                        src={qouteTop}
                        width={48}
                        height={48}
                        alt="Quote"
                        className="w-full h-full object-contain filter brightness-0 invert"
                      />
                    </div>
                  </div>

                  {/* Testimonial text */}
                  <blockquote className="text-xl md:text-2xl text-white/95 italic leading-relaxed mb-8 font-light">
                    {testimonials[currentIndex].testimonial}
                  </blockquote>

                  {/* Bottom quote */}
                  <div className="flex justify-end mb-6">
                    <div className="w-12 h-12 opacity-60">
                      <Image
                        src={qouteBottom.src}
                        width={48}
                        height={48}
                        alt="Quote"
                        className="w-full h-full object-contain filter brightness-0 invert"
                      />
                    </div>
                  </div>

                  {/* Author */}
                  <div className=" pt-6">
                    <cite className="text-lg font-semibold text-white not-italic">
                      — {testimonials[currentIndex].name}
                    </cite>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center mt-12 space-x-3">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-white/50 ${
                index === currentIndex
                  ? "bg-white scale-125 shadow-lg"
                  : "bg-white/40 hover:bg-white/60 hover:scale-110"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        {/* Progress bar */}
        {/* <div className="mt-8 max-w-md mx-auto">
          <div className="h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white rounded-full"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentIndex + 1) / testimonials.length) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div> */}
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: particle.left,
              top: particle.top,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>
    </section>
  );
}

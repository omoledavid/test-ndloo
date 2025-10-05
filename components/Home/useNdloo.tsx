"use client";

import { motion } from "framer-motion";
import feature1 from "@/public/images/feature1.png";
import feature2 from "@/public/images/feature2.png";
import feature3 from "@/public/images/feature3.png";
import Image from "next/image";

const mockSlides = [
  {
    id: 1,
    src: feature1,
    subtitle: "Secure and safe connection between you and your partner",
  },
  {
    id: 2,
    src: feature2,
    subtitle: "Advanced matching algorithms",
  },
  {
    id: 3,
    src: feature3,
    subtitle: "Easy communication and best user interface",
  },
];

export default function MakeBestUseOfNdloo() {
  return (
    <section className="px-6 py-16 bg-white text-gray-800 ">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold  mb-12">
        Make the best use of <br />
        <span className="text-red-800">Ndloo</span> today
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {mockSlides.map((slide, index) => (
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.2,
              duration: 0.6,
              ease: "easeOut",
              type: "spring",
              stiffness: 100,
              damping: 18,
            }}
            whileHover={{
              scale: 1.04,
              y: -4,
              transition: {
                type: "spring",
                stiffness: 250,
                damping: 20,
              },
            }}
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer">
            <Image
              src={slide.src}
              alt={`Feature ${slide.id}`}
              className="w-full h-64 object-cover"
              placeholder="blur"
            />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.2 + 0.3,
                duration: 0.5,
                ease: "easeOut",
              }}
              className="p-4">
              <p className="text-center text-lg text-gray-700 font-medium">
                {slide.subtitle}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

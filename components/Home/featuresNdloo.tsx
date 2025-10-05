"use client";
import { motion } from "framer-motion";
import Image from "next/image";
// import support from "@/public/icons/24-support.png";
import gift from "@/public/icons/gift.svg";
import livestream from "@/public/icons/live-stream.png";
import secure from "@/public/icons/security-safe.png";
import report from "@/public/icons/report.png";
import phone from "@/public/icons/phone.png";
import profile from "@/public/icons/profile-tick.png";
function FeaturesNdloo() {
  const features = [
    {
      title: "Gift a loved one",
      icon: gift,
    },

    {
      title: "Secured Connection",
      icon: secure,
    },
    {
      title: "Easy user interface",
      icon: phone,
    },

    {
      title: "Join a fun live stream",
      icon: livestream,
    },
    {
      title: "Custom Profile Fields",
      icon: profile,
    },
    {
      title: "Abuse report facility",
      icon: report,
    },
  ];

  return (
    <section className="px-6 py-16 bg-white text-gray-800">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-4xl font-bold mb-8">
        Why use <span className="text-red-800">Ndloo</span> to find <br /> your
        perfect match?
      </motion.h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6 bg-gray-100">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="bg-white shadow-md rounded-xl cursor-pointer py-12 text-center flex flex-col items-center gap-6">
            <Image
              src={feature.icon}
              alt={feature.title}
              width={200}
              height={200}
              className="w-12 h-12 object-contain"
            />
            <p className="text-gray-800 font-medium">{feature.title}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default FeaturesNdloo;

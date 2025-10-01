"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import orangeTick from "@/public/icons/orangeTick.svg";
import whiteTick from "@/public/icons/whiteTick.svg";
import Image from "next/image";
const plans = {
  Silver: [
    {
      title: "For starters",
      price: "₦40,000",
      duration: "/Week",
      features: [
        "Send unlimited messages and communication",
        "Unlock your messages",
        "No ads",
        "Hide your profile and photos",
      ],
    },
    {
      title: "Most Popular Plan",
      price: "₦120,000",
      duration: "/3 weeks",
      features: [
        "Send unlimited messages and communication",
        "Unlock your messages",
        "No ads",
        "Hide your profile and photos",
      ],
      highlight: true,
    },
    {
      title: "Serious for love package",
      price: "₦200,000",
      duration: "/month",
      features: [
        "Send unlimited messages and communication",
        "Unlock your messages",
        "No ads",
        "Hide your profile and photos",
      ],
    },
  ],
  Gold: [
    {
      title: "Gold Starter",
      price: "₦60,000",
      duration: "/Week",
      features: [
        "Unlimited communication",
        "Unlock all features",
        "No ads",
        "Exclusive profile visibility",
      ],
    },
    {
      title: "Gold Premium",
      price: "₦150,000",
      duration: "/3 weeks",
      features: [
        "Unlimited communication",
        "Unlock all features",
        "No ads",
        "Exclusive profile visibility",
      ],
      highlight: true,
    },
    {
      title: "Gold Elite",
      price: "₦250,000",
      duration: "/month",
      features: [
        "Unlimited communication",
        "Unlock all features",
        "No ads",
        "Exclusive profile visibility",
      ],
    },
  ],
  Medium: [
    {
      title: "Medium Starter",
      price: "₦30,000",
      duration: "/Week",
      features: ["Send messages", "Unlock your messages", "Basic support"],
    },
    {
      title: "Medium Plus",
      price: "₦90,000",
      duration: "/3 weeks",
      features: ["Send messages", "Unlock your messages", "Basic support"],
      highlight: true,
    },
    {
      title: "Medium Max",
      price: "₦160,000",
      duration: "/month",
      features: ["Send messages", "Unlock your messages", "Basic support"],
    },
  ],
};

export default function UpgradePlans() {
  const [activeTab, setActiveTab] = useState<"Silver" | "Gold" | "Medium">(
    "Gold"
  );
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full flex flex-col items-center py-10">
      {/* Tabs */}
      <div className="flex gap-3 mb-6">
        {(["Silver", "Gold", "Medium"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setActiveIndex(0);
            }}
            className={cn(
              "px-4 py-1 rounded-xl text-sm font-medium border cursor-pointer transition",
              activeTab === tab
                ? "bg-gradient-to-r from-[#FF6600] to-[#FF0000]  text-white"
                : "bg-[#91909052] text-[#1C1C1C] border-gray-300"
            )}>
            {tab}
          </button>
        ))}
      </div>

      {/* Cards container */}
      <div className="relative w-full max-w-5xl overflow-hidden">
        <div
          className="flex transition-transform duration-300"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
          {plans[activeTab].map((plan, idx) => (
            <div
              key={idx}
              className={cn(
                "min-w-full md:min-w-1/3 px-4",
                "flex justify-center"
              )}>
              <div
                className={cn(
                  "w-full md:w-80 rounded-xl p-6 shadow-md flex flex-col justify-between",
                  plan.highlight
                    ? "bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white"
                    : "bg-white text-gray-800 border-[#585858] border-2"
                )}>
                <div>
                  <h3
                    className={cn(
                      "font-semibold text-lg mb-2 text-white rounded-xl  text-center",
                      plan.highlight
                        ? " text-[#FF6600] bg-[#FFFFFF]"
                        : "bg-gradient-to-r from-[#FF6600] to-[#FF0000]"
                    )}>
                    {plan.title}
                  </h3>
                  <p
                    className={cn(
                      "text-2xl font-bold",
                      plan.highlight && "text-white"
                    )}>
                    {plan.price}
                    <span className="text-base font-normal">
                      {plan.duration}
                    </span>
                  </p>
                  <p className="text-[#A0A0A0] font-medium">
                    Get started plan, kick start your love life
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="text-red-500">
                          {plan.highlight ? (
                            <Image src={whiteTick} alt="white" />
                          ) : (
                            <Image src={orangeTick} alt="orange" />
                          )}
                        </span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  className={cn(
                    "mt-6 py-2 rounded-md font-medium cursor-pointer transition",
                    plan.highlight
                      ? "bg-white text-red-600"
                      : "bg-gradient-to-r from-[#FF6600] to-[#FF0000] text-white"
                  )}>
                  View plans
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Indicators */}
      <div className="flex gap-2 mt-6 md:hidden">
        {plans[activeTab].map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "w-3 h-3 rounded-full transition",
              activeIndex === idx ? "bg-red-500" : "bg-gray-300"
            )}
          />
        ))}
      </div>
    </div>
  );
}

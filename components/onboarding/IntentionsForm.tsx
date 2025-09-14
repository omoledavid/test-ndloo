"use client";

import { Button } from "../common";
import toast from "react-hot-toast";
import useOnboardingStore from "@/store/useOnboardingStore";

const intentions = [
  { title: "Long term partner", slug: "long-term-partner" },
  { title: "Short term dating", slug: "short-term-dating" },
  { title: "Casual dating", slug: "casual-dating" },
  { title: "Friendship", slug: "friendship" },
  { title: "Have a little fun", slug: "fun" },
];

interface IntentionsFormProps {
  onNext: () => void;
}

export default function IntentionsForm({ onNext }: IntentionsFormProps) {
  const { intention, setIntention } = useOnboardingStore();

  const nextFromIntentions = () => {
    if (!intention) {
      toast.error("Pick an option from the list");
      return;
    }
    onNext();
  };

  return (
    <div className="flex flex-col w-full gap-3 py-8">
      <div role="radiogroup" className="flex flex-col gap-3">
        {intentions.map(({ title, slug }) => {
          const selected = slug === intention;
          return (
            <button
              key={slug}
              role="radio"
              aria-checked={selected}
              onClick={() => setIntention(slug)}
              className={`border inline-flex justify-between cursor-pointer items-center rounded-md py-3 px-4 transition-colors ${
                selected
                  ? "border-[#FF6600] bg-[#FFF9F5]"
                  : "border-[#737373] bg-white hover:border-[#FF6600]/50"
              }`}>
              <span className="text-sm font-normal text-[#000000]">
                {title}
              </span>
              {selected && (
                <svg
                  width="21"
                  height="17"
                  viewBox="0 0 21 17"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M0.566543 10.6907C-0.188848 9.94161 -0.188848 8.72754 0.566543 7.97844C1.32193 7.22933 2.54619 7.22933 3.3009 7.97844L7.58099 12.2229L16.9672 0.71442C17.6348 -0.10878 18.8488 -0.239976 19.6796 0.42212C20.5097 1.08422 20.642 2.28809 19.9743 3.11129L9.31798 16.1771C9.25354 16.2689 9.17951 16.3566 9.09725 16.4382C8.34186 17.1873 7.11761 17.1873 6.36222 16.4382L0.566543 10.6907Z"
                    fill="url(#paint0_linear_766_4196)"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_766_4196"
                      x1="18.7479"
                      y1="7.99"
                      x2="-2.03432"
                      y2="7.50153"
                      gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FF0000" />
                      <stop offset="1" stopColor="#FF6600" />
                    </linearGradient>
                  </defs>
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <Button onClick={nextFromIntentions}>
        <span className="text-center font-normal text-sm text-white">
          Continue
        </span>
      </Button>
    </div>
  );
}

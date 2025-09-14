"use client";

import { useOnboarding } from "@/hooks";
import { Button } from "../common";
import toast from "react-hot-toast";
import { useEffect } from "react";
import { ArrowDown } from "lucide-react";

interface DateOfBirthFormProps {
  value: string; // store as string since <input type="date" /> expects string (yyyy-mm-dd)
  onChange: (val: string) => void;
  onNext: () => void;
}

export default function DateOfBirthForm({
  value,
  onChange,
  onNext,
}: DateOfBirthFormProps) {
  const { dob, setDob, setProgress, calculateAge } = useOnboarding();

  // keep local state in sync with parent prop
  useEffect(() => {
    if (value !== dob) {
      setDob(value);
    }
  }, [value, dob, setDob]);

  const nextFromDOB = async () => {
    if (!dob) {
      toast.error("Enter your date of birth");
      return;
    }
    const age = await calculateAge();
    if (age < 18) {
      toast.error("You must be above 18 to use this site");
      return;
    }
    setProgress(3);
    onNext();
  };

  return (
    <div className="py-8 flex flex-col gap-6">
      {/* Date input with icon */}
      <div className="relative w-full">
        <input
          id="date"
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-[#DDDDDD] bg-white rounded-md py-4 px-3 h-12 text-sm text-[#585858] appearance-none cursor-pointer"
        />
        {/* Calendar Icon overlay */}
        <div
          className="absolute inset-y-0 right-3 flex items-center cursor-pointer"
          onClick={() => document.getElementById("date")?.click()} // 👈 triggers date picker
        >
          {/* your SVG */}
        </div>
      </div>

      <div className="relative w-full">
        <input
          id="date"
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className=" gender-select w-full border border-[#DDDDDD] bg-white rounded-md py-4 px-3 h-12 text-sm text-[#585858] appearance-none cursor-pointer"
        />
        {/* Calendar Icon overlay */}

        {/* your SVG */}
        <ArrowDown />
      </div>
      {/* Continue button full width */}
      <Button onClick={nextFromDOB} className="w-full">
        <span className="text-center font-normal text-sm text-white">
          Continue
        </span>
      </Button>
    </div>
  );
}

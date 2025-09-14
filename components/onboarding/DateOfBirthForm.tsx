"use client";

import { useOnboarding } from "@/hooks";
import { Button } from "../common";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import arrowDown from "@/public/icons/arrowDown.svg";
import Image from "next/image";

interface DateOfBirthFormProps {
  value: string; // DOB
  onChange: (val: string) => void;
  onNext: () => void;
}

export default function DateOfBirthForm({
  value,
  onChange,
  onNext,
}: DateOfBirthFormProps) {
  const { dob, setDob, setProgress, calculateAge } = useOnboarding();
  const [gender, setGender] = useState<string>(
    () => localStorage.getItem("gender") || "" // load from localStorage if exists
  );

  // keep dob synced
  useEffect(() => {
    if (value !== dob) {
      setDob(value);
    }
  }, [value, dob, setDob]);

  // persist gender to localStorage
  useEffect(() => {
    if (gender) {
      localStorage.setItem("gender", gender);
    }
  }, [gender]);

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
    if (!gender) {
      toast.error("Select your gender");
      return;
    }
    setProgress(3);
    onNext();
  };

  const isDisabled = !dob || !gender;

  return (
    <div className="py-8 flex flex-col gap-6">
      {/* DOB input */}
      <div className="relative w-full">
        <input
          id="dob"
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full border border-[#DDDDDD] bg-white rounded-md py-4 px-3 h-12 text-sm text-[#585858] appearance-none cursor-pointer"
        />
      </div>

      {/* Gender select */}
      <div className="relative w-full">
        <select
          id="gender"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="gender-select w-full border border-[#DDDDDD] bg-white rounded-md py-4 px-3 h-12 text-sm text-[#585858] cursor-pointer appearance-none">
          <option value="" disabled>
            Select gender
          </option>
          <option value="male" className="cursor-pointer">
            Male
          </option>
          <option value="female" className="cursor-pointer">
            Female
          </option>
        </select>

        {/* Arrow icon overlay */}
        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
          <Image
            src={arrowDown}
            alt="select gender"
            className="w-4 h-4 text-gray-500"
          />
        </div>
      </div>

      {/* Continue button */}
      <Button
        onClick={nextFromDOB}
        disabled={isDisabled}
        className={`w-full ${
          isDisabled ? "opacity-50 cursor-not-allowed" : ""
        }`}>
        <span className="text-center font-normal text-sm text-white">
          Continue
        </span>
      </Button>
    </div>
  );
}

import { clsx, ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function getRandomItem<T>(arr: T[]): { index: number; item: T } {
  if (arr.length === 0) {
    throw new Error("Array cannot be empty");
  }
  const index = Math.floor(Math.random() * arr.length);
  return { index, item: arr[index] };
}

export function calculateAge(dobString: string): number {
  const dob = new Date(dobString);
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();

  // adjust if birthday hasn't happened yet this year
  const hasBirthdayPassed =
    today.getMonth() > dob.getMonth() ||
    (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());

  if (!hasBirthdayPassed) {
    age--;
  }

  return age;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

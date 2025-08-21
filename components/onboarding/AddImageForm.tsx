"use client";

import { useOnboarding } from "@/hooks";
import ImagePicker from "./ImagePicker";
import { Button } from "../common";
import toast from "react-hot-toast";
import ImageSlides from "./ImageSlides";

export default function AddImageForm() {
  const { loading, submitForm, images, setProgress } = useOnboarding();

  const submit = async () => {
    if (images.length < 3) {
      toast("Please upload at least three images");
      return;
    }
    await submitForm();
    setProgress(4);
  };

  return (
    <div className="py-8">
      <ImagePicker />
      <ImageSlides />
      <Button loading={loading} onClick={submit}>
        <span className="text-center font-normal text-sm text-[#FFFFFF]">
          Continue
        </span>
      </Button>
    </div>
  );
}

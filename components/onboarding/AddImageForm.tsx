"use client";

import { useOnboarding } from "@/hooks";
import ImagePicker from "./ImagePicker";
import { Button } from "../common";
import toast from "react-hot-toast";
import ImageSlides from "./ImageSlides";

export default function AddImageForm() {
  const { loading, submitForm, images, setProgress } = useOnboarding();

  console.log("images  uploaded", images);

  const submit = async () => {
    if (images.length < 3) {
      toast.error("Please upload at least three images");
      return;
    }
    await submitForm();
    setProgress(4);
  };

  return (
    <div className="py-8 space-y-4">
      <ImagePicker />
      {/* <ImageSlides /> */}

      {/* Helper text */}
      {images.length < 3 && (
        <p className="text-sm text-gray-500 text-center">
          Upload {3 - images.length} more photo
          {3 - images.length > 1 ? "s" : ""} to continue
        </p>
      )}

      {/* Continue button */}
      <Button
        loading={loading}
        onClick={submit}
        disabled={images.length < 3 || loading}
        className={`w-full ${
          images.length < 3 ? "opacity-50 cursor-not-allowed" : ""
        }`}>
        <span className="text-center font-normal text-sm text-white">
          Continue
        </span>
      </Button>
    </div>
  );
}

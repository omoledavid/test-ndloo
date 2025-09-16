"use client";

import { useRef, DragEvent, useState } from "react";
import axios, { AxiosError } from "axios";
import useOnboarding from "@/hooks/useOnboarding";
import toast from "react-hot-toast";
import Image from "next/image";
import { useAuthStore } from "@/store/useAuthStore";

//  API response types
interface ImageAttributes {
  name: string;
  path: string;
  is_main: number;
  order: number;
  created_at: string;
  updated_at?: string;
}

export interface ImageRelationship {
  id: number;
  type: "image";
  attributes: ImageAttributes;
}

interface UserImageResponse {
  status: string;
  message: string;
  data: {
    id: number;
    type: "user";
    relationships: {
      images: ImageRelationship[];
    };
  };
}

export default function ImagePicker() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { images, setImages } = useOnboarding();
  const [uploading, setUploading] = useState(false);

  const { token } = useAuthStore();

  const uploadImages = async (files: File[]) => {
    if (!token) {
      toast.error("No authentication token found");
      return;
    }

    try {
      setUploading(true);

      // case 1: No images yet - require at least 3
      if (images.length === 0) {
        if (files.length < 3) {
          toast.error("Please upload at least 3 images");
          return;
        }

        const formData = new FormData();
        files.forEach((file) => formData.append("images[]", file));

        const res = await axios.post<UserImageResponse>(
          "https://dev-api.ndloo.com/api/v1/user/image",
          formData,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        console.log("upload response", res.data.data.relationships.images);

        const uploadedImages = res.data.data.relationships.images;

        // Extract URLs
        const uploadedUrls = uploadedImages.map(
          (img: ImageRelationship) => img.attributes.path
        );

        setImages(uploadedUrls);
        toast.success(`${uploadedUrls.length} image(s) uploaded`);
      } else {
        // case 2: already 3 → replace the oldest (first in array)
        const file = files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);
        formData.append("_method", "put");

        // Replace the first image (you could also let user pick which to replace)
        const imageIdToReplace = 0; // index 0 by default
        const res = await axios.post<UserImageResponse>(
          `https://dev-api.ndloo.com/api/v1/user/image/${imageIdToReplace}`,
          formData,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );

        const uploadedUrls = res.data.data.relationships.images.map(
          (img: ImageRelationship) => img.attributes.path
        );

        setImages(uploadedUrls);
        toast.success("Image replaced successfully");
      }
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>;
      const msg =
        error.response?.data?.message || error.message || "Image upload failed";
      toast.error(msg);
      console.error("❌ Upload error:", error.response?.data || error);
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files ? Array.from(e.target.files) : [];
    if (files.length) uploadImages(files);
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const files = Array.from(e.dataTransfer.files);
    if (files.length) uploadImages(files);
  };

  const handleDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-md bg-[#FF00000A]">
      <label
        htmlFor="file-upload"
        className="flex flex-col items-center justify-center w-full h-48 border border-dashed border-[#FF6600] rounded-lg cursor-pointer transition"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={handleClick}
        tabIndex={0}>
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <svg
            width="61"
            height="49"
            viewBox="0 0 61 49"
            fill="none"
            xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M7.25992 0H53.7401C55.6358 0 57.3608 0.776299 58.6106 2.02524C59.8638 3.27933 60.6401 5.00348 60.6401 6.8992V41.7992C60.6401 43.6949 59.8638 45.4191 58.6149 46.6689C57.3608 47.9221 55.6358 48.6984 53.7401 48.6984H7.25992C5.36421 48.6984 3.63919 47.9221 2.38939 46.6732C1.13616 45.4191 0.359863 43.6949 0.359863 41.7992V6.8992C0.359863 5.00348 1.13616 3.27933 2.3851 2.02953C3.63919 0.776299 5.36421 0 7.25992 0ZM47.8411 9.68015C50.1717 9.68015 52.0605 11.569 52.0605 13.8996C52.0605 16.2302 50.1717 18.1191 47.8411 18.1191C45.5104 18.1191 43.6216 16.2302 43.6216 13.8996C43.6216 11.569 45.5104 9.68015 47.8411 9.68015ZM40.8003 20.4548L55.0602 38.3895C56.4224 40.0999 55.5474 43.2274 53.1671 43.2274H7.83206C5.47658 43.2274 4.55703 40.1222 5.93892 38.3895L15.119 26.8437C16.6819 24.881 19.3659 24.821 20.976 26.8437L25.4202 32.4339L34.9433 20.4548C36.5062 18.4922 39.1903 18.4322 40.8003 20.4548Z"
              fill="url(#paint0_linear_772_1815)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_772_1815"
                x1="55.7582"
                y1="22.8883"
                x2="-5.64922"
                y2="21.3994"
                gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF0000" />
                <stop offset="1" stopColor="#FF6600" />
              </linearGradient>
            </defs>
          </svg>

          <div className="flex my-4 flex-col items-center justify-center">
            <h6 className="text-sm font-semibold text-gray-700">
              {uploading ? "Uploading..." : "Upload a picture"}
            </h6>
            <span className="text-xs text-gray-500">
              Drag and drop or click to browse
            </span>
          </div>
        </div>

        <input
          id="file-upload"
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
          multiple={images.length === 0}
        />
      </label>

      {/*  Preview uploaded images */}
      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-2">
          {images.map((url, idx) => (
            <Image
              key={idx}
              src={url}
              alt={`Uploaded ${idx}`}
              width={100}
              height={100}
              className="w-full h-24 object-cover rounded-lg border"
            />
          ))}
        </div>
      )}
    </div>
  );
}

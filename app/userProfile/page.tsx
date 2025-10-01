"use client";

import Image from "next/image";
import { useUserProfile } from "@/hooks/useUserProfile";
import { useState } from "react";
import { LucideArrowLeft, X } from "lucide-react";
import addImage from "@/public/icons/add-image.svg";
import editIcon from "@/public/icons/edit-pencil.svg";
import { useImageUpload } from "@/hooks/useImageUpload";
import { useRouter } from "next/navigation";

// ---- Component ----
export default function UserProfilePage() {
  const { user, loading, error } = useUserProfile();
  const [activeTab, setActiveTab] = useState<
    "general" | "personality" | "lifestyle"
  >("general");
  const [deleting, setDeleting] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const router = useRouter();
  const { uploadImages, deleteImage } = useImageUpload();
  // Track the main profile image in UI
  const [mainImage, setMainImage] = useState<string | null>(null);

  console.log(user);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-500">
        Loading...
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="flex items-center justify-center h-screen text-red-500">
        Failed to load profile
      </div>
    );
  }

  const { id: userId, attribute, relationships } = user;
  const profileCompletion = attribute.on_boarding_progress ?? 0;

  // ---- Upload ----
  const handleAddImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !userId) return;

    // Convert FileList → File[]
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const updateUser = await uploadImages(files);
    console.log("updatedUser", updateUser);
    setUploading(false);

    e.target.value = "";
  };
  // ---- Delete ----
  const handleDelete = async (imageId: number) => {
    setDeleting(imageId);
    const updatedUser = await deleteImage(imageId);

    console.log("updatedUser", updatedUser);

    setDeleting(null);
  };

  // ---- Set as main profile image ----
  const handleSetAsProfileImage = (path: string) => {
    setMainImage(path);
    // optionally call API to persist:
    // await updateUserProfileImage(imageId);
  };

  // ---- Render profile data section ----
  const renderProfileData = (
    data: Record<string, string | null | undefined> | undefined
  ) => {
    if (!data || Object.keys(data).length === 0) {
      return <p className="text-gray-500">No information provided</p>;
    }

    return (
      <ul className="space-y-2">
        {Object.entries(data).map(([key, value]) => (
          <li key={key} className="flex justify-between pb-1">
            <span className="capitalize text-gray-700">
              {key.replace(/_/g, " ")}
            </span>
            <span className="font-medium text-black">{value ?? "Not set"}</span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Header */}
      <div className="relative">
        <div
          className="text-black flex items-center gap-3 py-4 px-2 "
          onClick={() => router.push("/dashboard/more")}>
          <LucideArrowLeft size={24} className=" cursor-pointer" />
          <p>Profile</p>
        </div>

        {/* Main Profile Image */}
        <Image
          src={mainImage || attribute.profile_image}
          alt={`${attribute.firstname} ${attribute.lastname}`}
          width={500}
          height={500}
          className="w-full h-80 object-cover"
        />

        {/* Progress circle top right */}
        <div className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
          {profileCompletion}%
        </div>
      </div>

      {/* Image collection */}
      <div className="flex gap-2 px-4 mt-3 overflow-x-auto">
        {relationships?.images?.map((img) => (
          <div
            key={img.id}
            onClick={() => handleSetAsProfileImage(img.attributes.path)}
            className="w-20 h-20 relative rounded-md cursor-pointer overflow-hidden flex items-center justify-center bg-gray-100">
            {/* If deleting this image, show a spinner overlay */}
            {deleting === img.id ? (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : (
              <Image
                src={img.attributes.path}
                alt={img.attributes.name || "User Image"}
                fill
                className="object-cover"
              />
            )}

            {/* Delete (X) button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(img.id);
              }}
              disabled={deleting === img.id}
              className="absolute top-1 right-1 bg-black/70 text-white p-1 rounded-full hover:bg-red-600 transition">
              <X size={14} />
            </button>
          </div>
        ))}

        {/* Add image (label triggers file input) */}
        <label className="w-20 h-20 flex items-center justify-center border-2 border-dashed border-gray-500 text-gray-800 text-sm rounded-md cursor-pointer relative">
          {uploading ? (
            // Upload spinner
            <div className="w-6 h-6 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <Image src={addImage} alt="Add" width={24} height={24} />
          )}
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleAddImage}
            disabled={uploading}
          />
        </label>
      </div>

      {/* User info */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              {attribute.firstname} {attribute.lastname} {attribute.age}
            </h2>
            <p className="text-gray-800 text-sm">{attribute.email}</p>
          </div>

          <button
            className="bg-gradient-to-r from-[#FF6600] via-red-500 to-[#FF0000] text-white px-3 py-1 rounded-xl text-sm font-medium"
            onClick={() => router.push("/update-profile")}>
            Edit{" "}
            <Image
              src={editIcon}
              alt="Edit"
              width={16}
              height={16}
              className="inline ml-1"
            />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-3 px-4 mt-6 ">
        {(["general", "personality", "lifestyle"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 text-sm py-2 px-7 rounded-md capitalize ${
              activeTab === tab
                ? " text-white bg-gradient-to-r from-[#FF6600] via-red-500 to-[#FF0000]"
                : "text-black"
            }`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="px-4 py-3 text-sm">
        {activeTab === "general" &&
          renderProfileData(attribute.profile_data?.general)}
        {activeTab === "personality" &&
          renderProfileData(attribute.profile_data?.personality)}
        {activeTab === "lifestyle" &&
          renderProfileData(attribute.profile_data?.lifestyle)}
      </div>
    </div>
  );
}

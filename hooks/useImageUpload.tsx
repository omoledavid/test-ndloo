import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/useAuthStore";
import { useUserProfile } from "./useUserProfile";

export const useImageUpload = () => {
  const token = useAuthStore((state) => state.token);
  const { refetch } = useUserProfile();

  // ---- Upload (multiple) ----
  const uploadImages = async (files: File[]) => {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append("images[]", file); // 👈 match curl
    });

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/image`,
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const updatedUser = await refetch();
      toast.success("Images uploaded successfully!");
      return updatedUser;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      toast.error(err.response?.data?.message || "Image upload failed");
    }
  };

  // ---- Delete ----
  const deleteImage = async (imageId: number) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/image/${imageId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );

      // ✅ Always refresh profile from backend
      const updateUser = await refetch();

      toast.success("Image deleted successfully!");
      return updateUser;
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      toast.error(err.response?.data?.message || "Image delete failed");
    }
  };

  return { uploadImages, deleteImage };
};

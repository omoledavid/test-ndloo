import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/useAuthStore";
import { useUserProfile } from "./useUserProfile";

export const useImageUpload = () => {
  const token = useAuthStore((state) => state.token);
  const { refetch } = useUserProfile();

  // ---- Upload ----
  const uploadImage = async (userId: number | string, file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("_method", "put");

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/v1/user/image/${userId}`,
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      // ✅ Always refresh profile from backend
      const updatedUser = await refetch();
      console.log("res", res);

      toast.success("Image uploaded successfully!");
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

  return { uploadImage, deleteImage };
};

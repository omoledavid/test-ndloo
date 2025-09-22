import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/useAuthStore";

export const useImageUpload = () => {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  // ---- Upload ----
  const uploadImage = async (userId: number | string, file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("_method", "put");

    try {
      const response = await axios.post(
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

      const newImage = response.data?.data;

      if (user && newImage) {
        setUser({
          ...user,
          relationships: {
            ...user.relationships,
            images: [...(user.relationships?.images || []), newImage],
          },
        });
      }

      toast.success("Image uploaded successfully!");
      return newImage;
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

      if (user) {
        setUser({
          ...user,
          relationships: {
            ...user.relationships,
            images: user?.relationships?.images?.filter(
              (img) => img.id !== imageId
            ),
          },
        });
      }

      toast.success("Image deleted successfully!");
    } catch (error) {
      const err = error as AxiosError<{ message?: string }>;
      toast.error(err.response?.data?.message || "Image delete failed");
    }
  };

  return { uploadImage, deleteImage };
};

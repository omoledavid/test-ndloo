import axios, { AxiosError } from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/useAuthStore";

export const useImageUpload = () => {
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  const uploadImage = async (userId: number | string, file: File) => {
    const formData = new FormData();
    formData.append("image", file);
    formData.append("_method", "put");

    try {
      const response = await axios.post(
        `https://dev-api.ndloo.com/api/v1/user/image/${userId}`,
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

      // ✅ Corrected update (plural `relationships`)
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

  return { uploadImage };
};

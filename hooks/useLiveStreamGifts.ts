import { useLiveStreamGiftStore, useLiveStreamStore } from "@/store";
import { isAxiosError } from "axios";
import { useState } from "react";
import useLiveStream from "./useLiveStream";
import useSocket from "./useSocket";
import toast from "react-hot-toast";
import api from "@/lib/api";
import { Gift } from "./useGifts";
import { useAuthStore } from "@/store/useAuthStore";
import { generateRandomId } from "@/utils/livestream";

export default function useLiveStreamGifts() {
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState<number | null>(null);

  const { gifts, setGifts } = useLiveStreamGiftStore();
  const { appendComment } = useLiveStream();
  const { setGiftImage, currentStream, setCurrentStream } =
    useLiveStreamStore();
  const { emit } = useSocket();
  const { user } = useAuthStore();

  const getGifts = async () => {
    const shouldLoad = gifts.length === 0;
    try {
      setLoading(shouldLoad);
      const response = await api.get("/user/gifts");
      const responseData = response.data.data;

      setGifts(responseData.gifts);
    } catch (error) {
      if (error instanceof Error && !isAxiosError(error)) {
        toast.error(error.message);
        return;
      }
      toast.error("An unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  const sendGift = async (gift: Gift, streamId: number) => {
    try {
      setSending(gift.id);
      const url = `/user/livestreams/${streamId}/send-gift`;
      const data = { gift_id: gift.id };
      const response = await api.post(url, data);
      const responseData = response.data.data;

      const newStreamData = responseData.livestream;
      newStreamData.relationships = currentStream?.relationships;

      setCurrentStream({
        ...currentStream, // grab from store
        ...newStreamData, // overwrite with new data
      });

      setGiftImage(gift.attribute.image_url);
      const commentId = await generateRandomId();
      appendComment({
        streamId,
        id: commentId,
        type: "gift",
        username: user?.attribute?.firstname as string,
        giftImage: gift.attribute.image_url,
        giftAmount: gift.attribute.price,
        content: gift.attribute.name,
      });

      emit("stream gift", {
        streamId,
        id: commentId,
        type: "gift",
        username: user?.attribute?.firstname,
        giftImage: gift.attribute.image_url,
        giftAmount: gift.attribute.price,
        content: gift.attribute.name,
        stream: newStreamData,
      });
      return;
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data.message);
        return;
      }
      if (error instanceof Error && !isAxiosError(error)) {
        toast.error(error.message);
        return;
      }
      toast.error("An unknown error occurred");
    } finally {
      setSending(null);
    }
  };

  return {
    loading,
    gifts,
    sending,
    getGifts,
    sendGift,
  };
}

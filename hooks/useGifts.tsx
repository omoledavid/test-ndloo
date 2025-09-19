"use client";

import { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/store/useAuthStore";

export interface GiftAttribute {
  name: string;
  slug: string;
  description: string;
  image_url: string;
  animation_url: string;
  price: string;
  category: string;
  is_active: boolean;
  popularity_score: number;
  created_at: string;
  updated_at: string;
  formatted_price: string;
}

export interface Gift {
  type: string;
  id: number;
  attribute: GiftAttribute;
}

interface GiftsResponse {
  status: string;
  message: string;
  data: {
    gifts: Gift[];
  };
}

interface GiftSendResponse {
  status: string;
  message: string;
  data?: unknown;
}

export function useGifts() {
  const { token } = useAuthStore();
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedGiftId, setSelectedGiftId] = useState<number | null>(null);
  const [sending, setSending] = useState(false);

  const fetchGifts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get<GiftsResponse>(
        "https://dev-api.ndloo.com/api/v1/user/gifts",
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log("gifts collection", res.data);
      
      setGifts(res.data.data.gifts);
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      setError(
        axiosErr.response?.data?.message ||
          axiosErr.message ||
          "Failed to load gifts"
      );
    } finally {
      setLoading(false);
    }
  };

  const sendGift = async (recipientId: number): Promise<boolean> => {
    if (!selectedGiftId) {
      setError("No gift selected");
      return false;
    }

    console.log("recipient id", recipientId);

    setSending(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("recipient_id", recipientId.toString());
      formData.append("gift_id", selectedGiftId.toString());

      const res = await axios.post<GiftSendResponse>(
        "https://dev-api.ndloo.com/api/v1/user/messages/gift",
        formData,
        {
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Gift sent:", res.data);
      return true;
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string }>;
      setError(
        axiosErr.response?.data?.message ||
          axiosErr.message ||
          "Failed to send gift"
      );
      return false;
    } finally {
      setSending(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchGifts();
    }
  }, [token]);

  return {
    gifts,
    loading,
    error,
    selectedGiftId,
    selectGift: (id: number) => setSelectedGiftId(id),
    refetch: fetchGifts,
    sendGift,
    sending,
  };
}
